import { AuthLayout } from "@/components/layouts/AuthLayout";
import { TermsComponent } from "@/features/terms/components/TermsComponent";

export default function TermsPage() {
  return (
    <AuthLayout>
      <div className="max-w-tight m-auto px-4 py-6 lg:py-10">
        <div className="text-center font-bold mb-2 lg:mb-4">利用規約</div>
        <div className="text-darkGray1 p-4 text-sm">
          <TermsComponent />
        </div>
      </div>
    </AuthLayout>
  );
};
