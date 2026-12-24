import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useFormik } from "formik";
import styles from "../Login/Login.module.css";
import { registerSchema, registerUser } from "../../utils/auth";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
    validationSchema: registerSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setFormError("");

      const result = await registerUser(values);
      setSubmitting(false);

      if (!result.ok) {
        setFormError(result.error);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        navigate("/Login", {
          state: { email: values.email.trim().toLowerCase() },
        });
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
              Account <span>Created!</span>
            </h2>

            <h3>
              Welcome to <span>StepX</span>
            </h3>

            <p>Redirecting you to sign in...</p>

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
            <span className={styles.tagline}>STEPX MEMBERS CLUB</span>

            <h1>
              Join the
              <br />
              <span>Movement.</span>
            </h1>

            <p>
              One account for faster checkout, saved favorites and drops
              before everyone else.
            </p>

            <div className={styles.perks}>
              <div className={styles.perk}>
                <span className={styles.perkIcon}>✓</span>
                <div>
                  <strong>Early access</strong>
                  <small>Shop new collections before public release.</small>
                </div>
              </div>

              <div className={styles.perk}>
                <span className={styles.perkIcon}>✓</span>
                <div>
                  <strong>Order tracking</strong>
                  <small>Follow every order from checkout to delivery.</small>
                </div>
              </div>

              <div className={styles.perk}>
                <span className={styles.perkIcon}>✓</span>
                <div>
                  <strong>Member offers</strong>
                  <small>Exclusive deals made for StepX members.</small>
                </div>
              </div>
            </div>
          </div>

          <span className={styles.visualFooter}>
            STEPX / ORIGINAL COLLECTION
          </span>
        </div>

        <div className={styles.formSide}>
          <div className={styles.formHeader}>
            <span className={styles.welcome}>CREATE YOUR ACCOUNT</span>

            <h2>
              Sign <span>Up</span>
            </h2>

            <p>Takes less than a minute to join StepX.</p>
          </div>

          <form className={styles.form} onSubmit={formik.handleSubmit} noValidate>
            {formError && (
              <div className={styles.formError} role="alert">
                {formError} <Link to="/Login">Sign in instead</Link>
              </div>
            )}

            <div className={styles.inputGroup}>
              <label htmlFor="name">Full Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                autoComplete="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={fieldError("name") ? styles.inputError : ""}
                aria-invalid={Boolean(fieldError("name"))}
              />

              {fieldError("name") && (
                <span className={styles.errorText}>{fieldError("name")}</span>
              )}
            </div>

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
                  placeholder="At least 8 characters, letters and numbers"
                  autoComplete="new-password"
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

            <div className={styles.inputGroup}>
              <label htmlFor="confirmPassword">Confirm Password</label>

              <input
                type={showPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Repeat your password"
                autoComplete="new-password"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={fieldError("confirmPassword") ? styles.inputError : ""}
                aria-invalid={Boolean(fieldError("confirmPassword"))}
              />

              {fieldError("confirmPassword") && (
                <span className={styles.errorText}>
                  {fieldError("confirmPassword")}
                </span>
              )}
            </div>

            <div>
              <label className={styles.terms}>
                <input
                  type="checkbox"
                  name="terms"
                  checked={formik.values.terms}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                <span>I agree to the terms and conditions.</span>
              </label>

              {fieldError("terms") && (
                <span className={styles.errorText}>{fieldError("terms")}</span>
              )}
            </div>

            <button
              type="submit"
              className={styles.loginButton}
              disabled={success || formik.isSubmitting}
            >
              {success
                ? "Welcome..."
                : formik.isSubmitting
                  ? "Creating..."
                  : "Create Account →"}
            </button>
          </form>

          <div className={styles.bottomText}>
            <span>Already a member?</span>

            <Link to="/Login">Sign In</Link>
          </div>

          <Link to="/" className={styles.backHome}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Register;
