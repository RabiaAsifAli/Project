import { useContext, useState } from "react";
import { createCheckoutSessionApi } from "../../api/orderApi";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import { formatPKR } from "../../utils/currency";

const CheckoutPage = () => {
  const { cartItems, shippingAddress, saveShippingAddress, totals } = useContext(CartContext);
  const [form, setForm] = useState(shippingAddress);
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    saveShippingAddress(form);
    setLoading(true);
    try {
      localStorage.setItem(
        "pendingCheckout",
        JSON.stringify({
          cartItems,
          shippingAddress: form
        })
      );
      const { data } = await createCheckoutSessionApi({ cartItems });
      window.location.href = data.url;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-shell">
      <div className="app-container">
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
      <form onSubmit={submitHandler} className="card mx-auto grid max-w-2xl gap-3">
        <input
          className="input"
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Postal Code"
          value={form.postalCode}
          onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Country"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
          required
        />
        <input
          className="input"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <p className="font-semibold">Order Total: {formatPKR(totals.totalPrice)}</p>
        <button className="btn-primary" disabled={loading || cartItems.length === 0} type="submit">
          {loading ? "Redirecting..." : "Pay with Stripe"}
        </button>
      </form>
      </div>
    </section>
  );
};

export default CheckoutPage;
