import { Component, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PayPalButtons, PayPalScriptProvider, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { giftAmount, monthlyPlans } from '../utils/gifts';

const options = {
  clientId: 'Ac00x0zRyN1kl1H-8Im6Xue2kdGHsVXkDfORzEOGV0DxUzaMv8ui1TfBCmTjI2Z6ohWnO3JQnTZT__2P',
  currency: 'USD',
};

function Unavailable() {
  return (
    <p role="alert" className="text-red-300">
      PayPal is unavailable. Please use the mailing address below or{' '}
      <Link className="underline" to="/contact">
        contact us
      </Link>
      .
    </p>
  );
}

class CheckoutBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Unavailable /> : this.props.children;
  }
}

function Checkout({
  amount,
  planId,
  onComplete,
}: {
  amount: string;
  planId?: string;
  onComplete: () => void;
}) {
  const [{ isRejected, isResolved }] = usePayPalScriptReducer();
  const [error, setError] = useState(false);
  if (isRejected) return <Unavailable />;
  if (!isResolved) return <p role="status">Loading PayPal…</p>;

  return (
    <>
      <PayPalButtons
        style={{ layout: 'vertical', shape: 'pill' }}
        createOrder={
          planId
            ? undefined
            : (_, actions) =>
                actions.order.create({
                  intent: 'CAPTURE',
                  purchase_units: [{ amount: { currency_code: 'USD', value: amount } }],
                })
        }
        createSubscription={
          planId ? (_, actions) => actions.subscription.create({ plan_id: planId }) : undefined
        }
        onApprove={async (data, actions) => {
          const confirmed = planId
            ? Boolean(data.subscriptionID)
            : (await actions.order?.capture())?.status === 'COMPLETED';
          if (confirmed) onComplete();
          else setError(true);
        }}
        onError={() => setError(true)}
      >
        <Unavailable />
      </PayPalButtons>
      {error && (
        <p role="alert" className="text-red-300">
          We couldn’t confirm your gift. Please check your PayPal activity before trying again or{' '}
          <Link className="underline" to="/contact">
            contact us
          </Link>
          .
        </p>
      )}
    </>
  );
}

export default function Donate() {
  const [monthly, setMonthly] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [custom, setCustom] = useState('');
  const [complete, setComplete] = useState(false);
  const planId = monthly && selected ? monthlyPlans.get(selected) : undefined;
  const amount = giftAmount(selected?.toString() ?? custom);
  const amounts = monthly ? [...monthlyPlans.keys()] : [25, 50, 100];

  return (
    <div className="wrap page">
      <div className="mx-auto max-w-xl">
        <h1 className="page-title">Support our mission</h1>
        <p className="intro">
          Your gift supports local outreach, mission trips and international evangelism.
        </p>
        {complete ? (
          <section className="rounded-2xl bg-zinc-900 p-6" role="status">
            <h2 className="text-2xl font-bold">Thank you for giving!</h2>
            <p className="mt-3">
              PayPal confirmed your {monthly ? 'monthly gift' : 'one-time donation'}. You can find the
              details in your PayPal account.
            </p>
          </section>
        ) : (
          <div className="rounded-2xl bg-zinc-900 p-4 sm:p-8">
            <fieldset className="mb-6">
              <legend className="mb-3 text-lg font-semibold">How often would you like to give?</legend>
              <div className="grid grid-cols-2 gap-2">
                {[false, true].map((recurring) => (
                  <button
                    key={String(recurring)}
                    aria-pressed={monthly === recurring}
                    className="rounded-lg bg-zinc-800 px-2 py-3 font-semibold hover:bg-zinc-700 aria-pressed:bg-white aria-pressed:text-black"
                    onClick={() => {
                      if (monthly === recurring) return;
                      setMonthly(recurring);
                      setSelected(null);
                      setCustom('');
                    }}
                  >
                    {recurring ? 'Monthly' : 'One time'}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-lg font-semibold">Choose an amount in USD</legend>
              <div className="grid grid-cols-3 gap-2">
                {amounts.map((value) => (
                  <button
                    key={value}
                    aria-pressed={selected === value}
                    className="rounded-lg border border-zinc-500 px-1 py-3 font-bold hover:border-white aria-pressed:bg-red-600 aria-pressed:border-red-600"
                    onClick={() => {
                      setSelected(value);
                      setCustom('');
                    }}
                  >
                    ${value}
                  </button>
                ))}
              </div>
              {!monthly && (
                <div className="mt-4">
                  <label className="mb-2 block text-zinc-300" htmlFor="custom">
                    Other amount ($)
                  </label>
                  <input
                    id="custom"
                    type="text"
                    inputMode="decimal"
                    value={custom}
                    className="field"
                    aria-invalid={Boolean(custom && !amount)}
                    aria-describedby="amount-feedback"
                    onChange={(event) => {
                      setCustom(event.target.value);
                      setSelected(null);
                    }}
                  />
                </div>
              )}
            </fieldset>
            <p role="status" id="amount-feedback" className="mt-5 font-semibold">
              {amount && (!monthly || planId)
                ? `${monthly ? 'Monthly gift' : 'One-time gift'} of $${amount}${monthly ? ' per month' : ''}`
                : custom
                  ? 'Enter at least $1 with up to two decimal places.'
                  : 'Select an amount to continue to PayPal.'}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Since January 1, 2023, Dream On has retained 5% of each transaction for operating costs.
            </p>
            {amount && (!monthly || planId) && (
              <div className="mt-5">
                <CheckoutBoundary key={monthly ? 'monthly' : 'once'}>
                  <PayPalScriptProvider
                    options={{
                      ...options,
                      intent: monthly ? 'subscription' : 'capture',
                      vault: monthly,
                      dataNamespace: monthly ? 'paypalMonthly' : 'paypalOnce',
                    }}
                  >
                    <Checkout
                      key={amount}
                      amount={amount}
                      planId={planId}
                      onComplete={() => setComplete(true)}
                    />
                  </PayPalScriptProvider>
                </CheckoutBoundary>
              </div>
            )}
          </div>
        )}
        <h2 className="mt-10 text-2xl font-bold">Give by mail</h2>
        <p className="mt-3 text-zinc-300">
          Please make checks payable to Dream On: Global and mail them to
        </p>
        <address className="mt-4 not-italic">
          Dream On: Global
          <br />
          830 Glynwood Road
          <br />
          Wapakoneta, Ohio 45895
        </address>
        <p className="mt-8 text-sm text-zinc-400">
          Dream On World is a registered 501(c)(3) nonprofit. Your donation is tax-deductible to the
          extent allowed by law.
        </p>
      </div>
    </div>
  );
}
