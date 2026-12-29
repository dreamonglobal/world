export function NewsletterSignup() {
  return (
    <section className="bg-red-950 py-16" id="newsletter" tabIndex={-1}>
      <div className="wrap grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="section-title">Stay connected</h2>
          <p className="mt-4 max-w-md text-lg text-red-100">
            Get mission trip news, stories from our teams and ways to pray for our partners.
          </p>
        </div>
        <form
          action="https://world.us13.list-manage.com/subscribe/post?u=4aef1c3aa32e524cd2e029692&amp;id=ffbff3fa9e"
          method="post"
        >
          <label className="mb-2 block font-semibold" htmlFor="newsletter-email">
            Email address
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="newsletter-email"
              name="EMAIL"
              type="email"
              autoComplete="email"
              required
              className="flex-1 rounded-full border border-white/60 bg-black/30 px-5 py-3"
            />
            <button className="btn-white" type="submit">
              Subscribe
            </button>
          </div>
          <p className="mt-3 text-sm text-red-100">
            Continue to Mailchimp to confirm your signup. Unsubscribe anytime.
          </p>
        </form>
      </div>
    </section>
  );
}
