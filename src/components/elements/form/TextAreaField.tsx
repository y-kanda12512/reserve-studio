'use client';

import { useState } from 'react';

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    className?: string;
    error?: string;
};

export const TextAreaField = ({ error, className, maxLength, value, onChange, ...textareaProps }: Props) => {
    const [text, setText] = useState(value?.toString() || '');

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setText(e.target.value);
        onChange?.(e);
    };

    return (
        <div className="relative">
            <textarea
                className={`w-full border border-darkGray5 p-2 rounded min-h-[150px] resize-none ${className || ''}`}
                maxLength={maxLength}
                value={text}
                onChange={handleChange}
                {...textareaProps}
            />
            {maxLength && (
                <div className="flex justify-end mt-1 text-xs text-darkGray7">
                    {text.length}/{maxLength}
                </div>
            )}
            {error && <p className="text-textAttention text-xs mt-1">{error}</p>}
        </div>
    );
};
