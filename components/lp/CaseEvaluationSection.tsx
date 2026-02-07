"use client";

export default function CaseEvaluationSection() {
  return (
    <section
      id="case-evaluation"
      className="bg-slate-50 section-padding border-t border-slate-200"
      aria-labelledby="case-eval-heading"
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <h2 id="case-eval-heading" className="text-2xl font-bold text-slate-900 text-center mb-2">
          Get Your Free Case Evaluation in 2 Minutes
        </h2>
        <p className="text-slate-600 text-center mb-6">
          Answer a few quick questions and an experienced personal injury attorney
          will review your case at no cost. Free &amp; confidential.
        </p>
        <form
          className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="relation" className="block text-sm font-medium text-slate-700 mb-1">
                Are you injured, or calling on behalf of someone?
              </label>
              <select
                id="relation"
                name="relation"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 transition-colors focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                <option value="">Select an option</option>
                <option value="self">I was injured</option>
                <option value="behalf">I am calling on behalf of the injured person</option>
                <option value="family">I am calling on behalf of a family member</option>
                <option value="friend">I am calling on behalf of a friend</option>
              </select>
            </div>
            <div>
              <label htmlFor="accident-type" className="block text-sm font-medium text-slate-700 mb-1">
                What type of accident occurred?
              </label>
              <select
                id="accident-type"
                name="accidentType"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 transition-colors focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                <option value="">Select an option</option>
                <option value="car">Car Accident</option>
                <option value="motorcycle">Motorcycle Accident</option>
                <option value="bicycle">Bicycle Accident</option>
                <option value="truck">Truck Accident</option>
                <option value="slip">Slip and Fall</option>
                <option value="work">Workplace Injury</option>
                <option value="wrongful">Wrongful Death</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="hospital" className="block text-sm font-medium text-slate-700 mb-1">
                Did you or the injured person receive hospital care?
              </label>
              <select
                id="hospital"
                name="hospital"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 transition-colors focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            <div>
              <label htmlFor="when" className="block text-sm font-medium text-slate-700 mb-1">
                When did the accident occur?
              </label>
              <select
                id="when"
                name="when"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 transition-colors focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                <option value="">Select an option</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="1-3">1–3 Months Ago</option>
                <option value="3-6">3–6 Months Ago</option>
                <option value="6-12">6–12 Months Ago</option>
                <option value="12+">Over 12 Months Ago</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-1">
                  First Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 transition-colors focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-1">
                  Last Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 transition-colors focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 transition-colors focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 transition-colors focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              />
            </div>
            <p className="text-xs text-slate-500">
              I agree to receive text messages. Message and data rates may apply. Reply STOP to opt out.
            </p>
            <button
              type="submit"
              className="w-full min-h-tap rounded-lg bg-red-700 px-6 py-4 text-lg font-bold text-white shadow-lg shadow-red-900/30 transition-all hover:bg-red-800 hover:shadow-xl hover:shadow-red-900/40 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Get My Free Review
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
