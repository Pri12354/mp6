export default function UserInfo({ session }: { session: any }) {
    return (
        <div className="text-center">
            {session.user?.image && (
                <img
                    src={session.user.image}
                    alt="Profile"
                    width={80}
                    height={80}
                    className="rounded-full mx-auto mb-4"
                />
            )}
            <h2 className="text-xl font-semibold">{session.user?.name}</h2>
            <p className="text-gray-600">{session.user?.email}</p>
        </div>
    );
}