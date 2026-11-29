
import styles from "./Benefits.module.css";

const benefits = [
  {
    icon: "🚚",
    title: "Free Shipping",
    description: "On orders over $50",
  },
  {
    icon: "🛡️",
    title: "Secure Payment",
    description: "100% secure payment",
  },
  {
    icon: "🎧",
    title: "24/7 Support",
    description: "Always here to help",
  },
  {
    icon: "↩️",
    title: "Easy Returns",
    description: "30 days return",
  },
];

function Benefits() {
  return (
    <section className={styles.benefits}>
      {benefits.map((benefit, index) => (
        <div className={styles.item} key={index}>
          <span className={styles.icon}>
            {benefit.icon}
          </span>

          <div className={styles.info}>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Benefits;
