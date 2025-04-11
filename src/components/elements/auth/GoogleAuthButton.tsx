import Image from "next/image";
import { Auth, getAdditionalUserInfo, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { usePathname, useRouter } from "next/navigation";

type GoogleButtonProps = {
    auth: Auth;
};

export const GoogleAuthButton = ({ auth }: GoogleButtonProps) => {
    const router = useRouter();
    const provider = new GoogleAuthProvider();
    const pathname = usePathname();

    provider.setCustomParameters({
        prompt: "select_account",
    });

    const handleGoogleSignIn = async () => {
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
            alert("Googleログインに失敗しました、\nしばらく経ってからお試しください。");

            if (pathname.startsWith("/login")) {
                router.push("/login");
            } else {
                router.push("/signup");
            }
        }
    };

    return (
        <button onClick={handleGoogleSignIn} className="flex items-center justify-center gap-x-[15px] p-[11px] border border-darkGray5 rounded-[10px] transition-opacity duration-300 hover:opacity-70 text-[20px] font-medium">
            <Image src="/loginSignup/googleIcon.png" alt="Googleアイコン" width={24} height={24} className="w-[24px] h-[24px] object-contain" />
            <span className="text-[20px] text-black/[0.54]">Googleで続行する</span>
        </button>
    );
};
