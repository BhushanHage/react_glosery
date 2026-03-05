export default function Login() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Login</h1>
      <form className="mt-4 flex flex-col space-y-2">
        <input
          type="text"
          placeholder="Username"
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded mt-2"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
