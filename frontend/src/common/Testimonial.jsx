import { useEffect, useState } from "react";
import "../styles/Testimonial.css";

const Testimonial = () => {
  const [reviews, setReviews] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    message: "",
    rating: 0,
  });

  const fetchReviews = async () => {
    const res = await fetch(
      "http://localhost/webnexsite/backend/api/get_testimonials.php"
    );
    const data = await res.json();
    setReviews(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.message || formData.rating === 0) {
      alert("Please fill all required fields");
      return;
    }

    setStatus("Submitting...");

    const res = await fetch(
      "http://localhost/webnexsite/backend/api/add_testimonial.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    );

    const data = await res.json();

    if (data.success) {
      setStatus("Thank you for your review!");
      setFormData({ name: "", role: "", message: "", rating: 0 });
      fetchReviews();
    } else {
      setStatus("Failed to submit review");
    }
  };

  // 🔹 Reviews to show
  const visibleReviews = showAll ? reviews : reviews.slice(0, 3);

  return (
    <section className="testimonial-section">
      <h2>
        Client <span>Reviews</span>
      </h2>

      {/* FORM */}
      <form className="review-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />

        <input
          type="text"
          name="role"
          placeholder="Your Profession (optional)"
          value={formData.role}
          onChange={(e) =>
            setFormData({ ...formData, role: e.target.value })
          }
        />

        <textarea
          name="message"
          placeholder="Write your review"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        ></textarea>

        {/* STAR RATING */}
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={star <= formData.rating ? "star active" : "star"}
              onClick={() =>
                setFormData({ ...formData, rating: star })
              }
            >
              ★
            </span>
          ))}
        </div>

        <button type="submit">Submit Review</button>
        <p className="status">{status}</p>
      </form>

      {/* REVIEWS */}
      <div className="testimonial-grid">
        {visibleReviews.map((review) => (
          <div className="testimonial-card" key={review.id}>
            <p>"{review.message}"</p>

            <div className="rating-display">
              {[...Array(Number(review.rating))].map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>

            <h4>{review.name}</h4>
            <span>{review.role}</span>
          </div>
        ))}
      </div>

      {/* SEE MORE BUTTON */}
      {reviews.length > 3 && !showAll && (
        <div className="see-more-wrapper">
          <button
            className="see-more-btn"
            onClick={() => setShowAll(true)}
          >
            See More Reviews
          </button>
        </div>
      )}
    </section>
  );
};

export default Testimonial;
