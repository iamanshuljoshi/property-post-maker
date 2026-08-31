import FormField from "./FormField";

export default function InputForm({ form, onChange }) {
  const update = (key) => (value) => onChange({ ...form, [key]: value });

  return (
    <form className="input-form" onSubmit={(event) => event.preventDefault()}>
      <div className="input-form__header">
        <p className="input-form__eyebrow">New creative</p>
        <h1 className="input-form__title">Turn a listing into a creative</h1>
        <p className="input-form__subtitle">
          Fill in the details below — your card updates on the right as you
          type.
        </p>
      </div>

      <div className="input-form__fields">
        <FormField
          id="propertyType"
          label="Property & type"
          placeholder="e.g. 3BHK Apartment, Sector 62"
          value={form.propertyType}
          onChange={update("propertyType")}
        />
        <FormField
          id="location"
          label="Location"
          placeholder="e.g. Noida, Uttar Pradesh"
          value={form.location}
          onChange={update("location")}
        />
        <FormField
          id="price"
          label="Price"
          placeholder="e.g. ₹1.25 Cr or ₹45,000 / month"
          value={form.price}
          onChange={update("price")}
        />
        <FormField
          id="highlights"
          label="Highlights"
          placeholder="e.g. Park-facing, 2 balconies, Covered parking, Ready to move"
          hint="Separate each highlight with a comma."
          value={form.highlights}
          onChange={update("highlights")}
          multiline
        />
      </div>
    </form>
  );
}
