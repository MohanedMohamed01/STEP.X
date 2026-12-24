
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Login.module.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

     setSuccess(true);

  setTimeout(() => {
    navigate("/");
  }, 3000);
  };

  return (
    <main className={styles.loginPage}>


      {success && (
  <div className={styles.successOverlay}>

    <div className={styles.successBox}>

      <div className={styles.successIcon}>
        ✓
      </div>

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

            <span className={styles.welcome}>
              WELCOME BACK
            </span>

            <h2>
              Sign <span>In</span>
            </h2>

            <p>
              Enter your details to access your account.
            </p>

          </div>

          <form
            className={styles.form}
            onSubmit={handleSubmit}
          >

            <div className={styles.inputGroup}>

              <label htmlFor="email">
                Email Address
              </label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                required
              />

            </div>

            <div className={styles.inputGroup}>

              <label htmlFor="password">
                Password
              </label>

              <div className={styles.passwordBox}>

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className={styles.showPassword}
                  onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? "HIDE" : "SHOW"}
                </button>

              </div>

            </div>

            <div className={styles.formOptions}>

              <label className={styles.remember}>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <span className={styles.forgot}>
                Forgot password?
              </span>

            </div>

            <button
              type="submit"
              className={styles.loginButton}
              disabled={success}>

               {success ? "Welcome..." : "Login →"}

            </button>

          </form>

          <div className={styles.bottomText}>
            <span>New to StepX?</span>

            <Link to="/products">
              Explore Collection
            </Link>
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
