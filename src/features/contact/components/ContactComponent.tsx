'use client';

import Link from 'next/link';
import { useState } from 'react';
import { z } from "zod";
import { Button } from '@/components/elements/button/Button';
import { InputField } from '@/components/elements/form/InputField';
import { TextAreaField } from '@/components/elements/form/TextAreaField';
import { postContact } from '../api/postContact';
import { getIdTokenByClient } from '@/utils/getIdTokenByClient';
import { toast } from "react-toastify";

export const ContactComponent = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        message: '',
        email: '',
    });
    const schema = z.object({
        name: z
            .string()
            .regex(/^[a-zA-Zぁ-んァ-ヴ一-龥]*$/, "漢字、半角英字、ひらがな、全角カタカナで入力してください。")
            .min(1, "姓を入力してください。")
            .max(30, "姓は30字以内で入力してください。"),
    });

    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});

    const handleChange = (field: keyof typeof formData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: '' }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = schema.safeParse(formData);
            if (!result.success) {
                const fieldErrors: Partial<Record<keyof typeof formData, string>> = {};
                result.error.issues.forEach((issue) => {
                    const key = issue.path[0] as keyof typeof formData;
                    fieldErrors[key] = issue.message;
                });
                setErrors(fieldErrors);
                return;
            };
            setErrors({});
            const contactBody = {
                name: formData.name,
                message: formData.message,
                email: formData.email,
            };
            const idToken = await getIdTokenByClient();
            if (!idToken) return;
            await postContact(contactBody, idToken);
            toast.success("お問い合わせが完了しました。");
            setFormData({
                name: '',
                message: '',
                email: '',
            });
        } catch (error) {
            console.error("お問い合わせに失敗しました:", error);
        } finally {
            setIsLoading(false);
        };
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6">
            <p className="text-sm text-darkGray7 font-light mb-4 lg:mb-6">
                BlastOutについてのご不明点は、まずは
                <Link href="/" className="text-accent">
                    ガイド
                </Link>
                をご確認ください。必要な回答内容が得られない場合は、以下のお問い合わせフォームをご利用ください。
            </p>
            <ul className="text-xs text-darkGray7 font-light mb-8 lg:mb-12 list-disc ml-4">
                <li>弊社お問合せ時間内に順次対応させていただきます。</li>
                <li>
                    お問い合わせ内容によっては、お時間を頂戴する場合や、お答えしかねる場合もございます。
                    あらかじめご了承くださいませ。
                </li>
            </ul>
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    内容
                </label>
                <TextAreaField
                    name="message"
                    placeholder="お問い合わせ内容をご入力ください（1000文字以内）"
                    maxLength={1000}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    error={errors.message}
                />
            </div>
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    お名前
                </label>
                <InputField
                    type="text"
                    name="name"
                    placeholder="お名前"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    error={errors.name}
                />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    メールアドレス
                </label>
                <InputField
                    type="email"
                    name="email"
                    placeholder="例）gio@blastout.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    error={errors.email}
                />
            </div>
            <p className="text-sm text-dark-gray font-light text-center mb-2">
                <Link href="/privacy" className="text-accent underline">
                    プライバシーポリシー
                </Link>
                に同意の上、送信してください。
            </p>
            <div className="flex justify-center">
                <Button
                    type="submit"
                    isDisabled={
                        isLoading ||
                        formData.name.trim() === "" ||
                        formData.message.trim() === "" ||
                        formData.email.trim() === ""
                    }
                >
                    送信
                </Button>
            </div>
        </form>
    );
};
