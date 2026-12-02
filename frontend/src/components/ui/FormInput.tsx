import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: LucideIcon;
}

export const FormInput = ({ label, icon: Icon, id, ...props }: FormInputProps) => {
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <div className="input-wrapper">
        <Icon className="input-icon" />
        <input id={id} className="form-input" {...props} />
      </div>
    </div>
  );
};