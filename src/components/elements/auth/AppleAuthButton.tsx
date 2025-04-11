import Image from "next/image";
import { Auth, getAdditionalUserInfo, OAuthProvider, signInWithPopup } from "firebase/auth";
import { usePathname, useRouter } from "next/navigation";

type AppleAuthButtonProps = {
    auth: Auth;
};

export const AppleAuthButton = ({ auth }: AppleAuthButtonProps) => {
    const router = useRouter();
    const provider = new OAuthProvider("apple.com");
    const pathname = usePathname();

    provider.setCustomParameters({
        prompt: "select_account",
    });

    const handleSubmit = async () => {
        try {
            const userCredential = await signInWithPopup(auth, provider);
            const isNewUser = getAdditionalUserInfo(userCredential)?.isNewUser;

            if (isNewUser) {
                router.push("/signup/information");
            } else {
                alert("ログインしました。");
                router.push("/");
            }
        } catch (error) {
            auth.currentUser?.delete();
            alert("Appleログインに失敗しました、\nしばらく経ってからお試しください。");

            if (pathname.startsWith("/login")) {
                router.push("/login");
            } else {
                router.push("/signup");
            }
        }
    };

    return (
        <button onClick={handleSubmit} className="flex items-center justify-center gap-x-[15px] p-[11px] bg-black border border-black rounded-[10px] transition-opacity duration-300 hover:opacity-70 text-[20px] font-medium">
            <Image src="/loginSignup/appleIcon.png" alt="" width={24} height={24} className="w-[24px] h-[24px] object-contain" />
            <span className="text-white text-[20px]">Appleで続行する</span>
        </button>
    );
};
