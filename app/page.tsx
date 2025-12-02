import { auth } from "@/auth";
import SignIn from "./components/SignIn";
import SignOut from "./components/SignOut";
import UserInfo from "./components/UserInfo";

export default async function Home() {
    const session = await auth();

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
                <h1 className="text-2xl font-bold mb-6 text-center">
                    OAuth Application
                </h1>

                {!session ? (
                    <SignIn />
                ) : (
                    <>
                        <UserInfo session={session} />
                        <SignOut />
                    </>
                )}
            </div>
        </main>
    );
}