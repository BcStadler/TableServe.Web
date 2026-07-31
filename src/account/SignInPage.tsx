import { useForm, type SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useStaffContext } from "../App";
import { staffAPI } from "../staff/StaffAPI";
import type { IStaff } from "../staff/IStaff";

interface IAccount {
  username: string;
  password: string;
}

function persistStaff(staff: Omit<IStaff, "password">) {
  localStorage.setItem("staff", JSON.stringify(staff));
}

function SignInPage() {
  const navigate = useNavigate();
  const { setStaff } = useStaffContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IAccount>({
    defaultValues: async () => ({ username: "", password: "" }),
  });

  const signin: SubmitHandler<IAccount> = async (account) => {
    try {
      const authenticatedStaff = await staffAPI.findByAccount(
        account.username,
        account.password,
      );
      const { password, ...safeStaff } = authenticatedStaff;
      void password;

      persistStaff(safeStaff);
      setStaff(safeStaff as IStaff);
      navigate("/orders");
    } catch {
      toast.error("Unsuccessful sign in. Please try again.");
    }
  };

  return (
    <section className="signin d-flex align-items-center justify-content-center p-3">
      <div
        className="card shadow-sm border-0"
        style={{ maxWidth: 420, width: "100%" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center mb-4">
            <svg
              width={78}
              height={32}
              viewBox="0 0 78 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M55.5 0H77.5L58.5 32H36.5L55.5 0Z" fill="#FF7A00" />
              <path d="M35.5 0H51.5L32.5 32H16.5L35.5 0Z" fill="#FF9736" />
              <path d="M19.5 0H31.5L12.5 32H0.5L19.5 0Z" fill="#FFBC7D" />
            </svg>
            <span className="h4 ms-2 mb-0" style={{ color: "#FF7A00" }}>
              TableServe
            </span>
          </div>
          <p className="text-body-secondary text-center mb-4">
            Sign in to continue
          </p>

          <form className="d-flex flex-column" onSubmit={handleSubmit(signin)}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <input
                id="username"
                type="text"
                {...register("username", { required: "Username is required" })}
                className={`form-control ${errors.username ? "is-invalid" : ""}`}
                autoComplete="username"
              />
              <div className="invalid-feedback">{errors.username?.message}</div>
            </div>
            <div className="mb-4">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                {...register("password", { required: "Password is required" })}
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                autoComplete="current-password"
              />
              <div className="invalid-feedback">{errors.password?.message}</div>
            </div>
            <button className="btn btn-lg btn-primary" type="submit">
              Sign in
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default SignInPage;
