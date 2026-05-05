const Topbar = () => {
  return (
    <div className="bg-white shadow p-4 flex justify-between">
      <h2 className="font-semibold">Admin Dashboard</h2>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          window.location.href = "/login";
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Topbar;