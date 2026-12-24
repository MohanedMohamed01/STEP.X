import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useFormik } from "formik";
import styles from "./Login.module.css";
import { loginSchema, loginUser } from "../../utils/auth";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: location.state?.email || "",
      password: "",
      remember: false,
    },
    validationSchema: loginSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setFormError("");

      const result = await loginUser(values);
      setSubmitting(false);

      if (!result.ok) {
        setFormError(result.error);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        navigate("/");
      }, 2500);
    },
  });

  const fieldError = (name) =>
    formik.touched[name] && formik.errors[name] ? formik.errors[name] : "";

  return (
    <main className={styles.loginPage}>
      {success && (
        <div className={styles.successOverlay}>
          <div className={styles.successBox}>
            <div className={styles.successIcon}>✓</div>

            <h2>
              Login <span>Successful!</span>
            </h2>

            <h3>
              Welcome to <span>StepX</span>
            </h3>

            <div className={styles.loader}></div>
          </div>
        </div>
      )}

      <div className={styles.loginContainer}>
        <div className={styles.visual}>
          <p className={styles.logo}>
            Step<span>X</span>.
          </p>

          <div className={styles.visualContent}>
            <span className={styles.tagline}>
              MOVE DIFFERENT. MOVE WITH STEPX.
            </span>

            <h1>
              Every Step
              <br />
              <span>Starts Here.</span>
            </h1>

            <p>
              Welcome to StepX. Sign in and discover
              a world of style, comfort and confidence.
            </p>

            <div className={styles.shoeFrame}>
              <img
                src="/images/login-re.png"
                alt="StepX featured sneaker"
                className={styles.shoeImage}
              />
            </div>
          </div>

          <span className={styles.visualFooter}>
            STEPX / ORIGINAL COLLECTION
          </span>
        </div>

        <div className={styles.formSide}>
          <div className={styles.formHeader}>
            <span className={styles.welcome}>WELCOME BACK</span>

            <h2>
              Sign <span>In</span>
            </h2>

            <p>Enter your details to access your account.</p>
          </div>

          <form className={styles.form} onSubmit={formik.handleSubmit} noValidate>
            {formError && (
              <div className={styles.formError} role="alert">
                {formError}
              </div>
            )}

            <div className={styles.inputGroup}>
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={fieldError("email") ? styles.inputError : ""}
                aria-invalid={Boolean(fieldError("email"))}
              />

              {fieldError("email") && (
                <span className={styles.errorText}>{fieldError("email")}</span>
              )}
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Password</label>

              <div className={styles.passwordBox}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={fieldError("password") ? styles.inputError : ""}
                  aria-invalid={Boolean(fieldError("password"))}
                />

                <button
                  type="button"
                  className={styles.showPassword}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

              {fieldError("password") && (
                <span className={styles.errorText}>{fieldError("password")}</span>
              )}
            </div>

            <div className={styles.formOptions}>
              <label className={styles.remember}>
                <input
                  type="checkbox"
                  name="remember"
                  checked={formik.values.remember}
                  onChange={formik.handleChange}
                />
                <span>Remember me</span>
              </label>

              <span className={styles.forgot}>Forgot password?</span>
            </div>

            <button
              type="submit"
              className={styles.loginButton}
              disabled={success || formik.isSubmitting}
            >
              {success
                ? "Welcome..."
                : formik.isSubmitting
                  ? "Checking..."
                  : "Login →"}
            </button>
          </form>

          <div className={styles.bottomText}>
            <span>New to StepX?</span>

            <Link to="/Register">Create Account</Link>
          </div>

          <Link to="/" className={styles.backHome}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Login;
