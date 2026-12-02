import { Request, Response } from 'express';
import { Resource } from '../models/Resource.js';
import { supabase } from '../config/supabase.js';
import { SUPABASE_BUCKET_NAME } from '../config/env.js';

// @desc    Get all resources with optional filtering (subject, level, type, year, search)
// @route   GET /api/resources
export const getResources = async (req: Request, res: Response): Promise<void> => {
  try {
    const { subject, level, type, year, search } = req.query;
    const filter: Record<string, any> = {};

    if (subject) filter.subject = subject;
    if (level) filter.level = level;
    if (type) filter.type = type;
    if (year) filter.year = Number(year);
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    const resources = await Resource.find(filter)
      .populate('uploadedBy', 'name email role')
      .populate('linkedPaperId', 'title fileUrl type year') // Populate parent paper details if linked
      .sort({ level: 1, subject: 1, year: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      data: resources,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching resources', error: (error as Error).message });
  }
};

// @desc    Get single resource by ID & increment download count
// @route   GET /api/resources/:id
export const getResourceById = async (req: Request, res: Response): Promise<void> => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate('uploadedBy', 'name email role')
      .populate('linkedPaperId', 'title fileUrl type year');

    if (!resource) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }

    resource.downloadsCount += 1;
    await resource.save();

    // Find any marking schemes or child items linked to this paper
    const linkedSchemes = await Resource.find({ linkedPaperId: resource._id });

    res.status(200).json({ 
      success: true, 
      data: {
        ...resource.toObject(),
        linkedSchemes,
      } 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching resource', error: (error as Error).message });
  }
};

// @desc    Upload resource file to Supabase Storage and save metadata in MongoDB
// @route   POST /api/resources
export const uploadResource = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, subject, level, type, year, linkedPaperId } = req.body;

    if (!title || !subject || !level || !type) {
      res.status(400).json({ message: 'Please provide all required fields (title, subject, level, type)' });
      return;
    }

    if (!req.file) {
      res.status(400).json({ message: 'Please upload a document file (PDF or Word)' });
      return;
    }

    const bucketName = SUPABASE_BUCKET_NAME;
    const fileExt = req.file.originalname.split('.').pop();
    const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}.${fileExt}`;
    const filePath = `${subject.toLowerCase()}/${level.toLowerCase()}/${type}/${fileName}`;

    // Upload file buffer to Supabase Storage Bucket
    const { error: uploadError } = await supabase.storage
      .from(bucketName as string)
      .upload(filePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (uploadError) {
      res.status(500).json({ message: 'Supabase storage upload failed', error: uploadError.message });
      console.log(uploadError.message)
      return;
    }

    // Get Public URL from Supabase
    const { data: publicUrlData } = supabase.storage
      .from(bucketName as string)
      .getPublicUrl(filePath);

    const fileUrl = publicUrlData.publicUrl;

    // Save metadata and URL in MongoDB
    const resource = await Resource.create({
      title,
      description,
      subject,
      level,
      type,
      year: year ? Number(year) : undefined,
      linkedPaperId: linkedPaperId || null,
      fileUrl,
      uploadedBy: req.user?.userId,
    });

    res.status(201).json({
      success: true,
      message: 'Resource uploaded successfully',
      data: resource,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during resource upload', error: (error as Error).message });
  }
};

// @desc    Delete resource from MongoDB and Supabase Storage
// @route   DELETE /api/resources/:id
export const deleteResource = async (req: Request, res: Response): Promise<void> => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }

    // Check permissions (Admin or Uploader)
    if (req.user?.role !== 'admin' && resource.uploadedBy.toString() !== req.user?.userId) {
      res.status(403).json({ message: 'Not authorized to delete this resource' });
      return;
    }

    // Extract storage file path from Supabase public URL to delete it from bucket
    const bucketName = process.env.SUPABASE_BUCKET_NAME || 'zimsec-resources';
    if (resource.fileUrl.includes(bucketName)) {
      const urlParts = resource.fileUrl.split(`${bucketName}/`);
      if (urlParts.length > 1) {
        const storageFilePath = urlParts[1];
        await supabase.storage.from(bucketName).remove([storageFilePath]);
      }
    }

    await resource.deleteOne();

    res.status(200).json({ success: true, message: 'Resource deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error while deleting resource', error: (error as Error).message });
  }
};