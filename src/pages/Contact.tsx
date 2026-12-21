import { useState, type SubmitEvent } from 'react'
import { useSearchParams } from 'react-router'
import { serviceAreas } from '../content/services.ts'
import './Contact.css'

function Field({ label, name, type = 'text', required = false, auto }: {
  label: string; name: string; type?: string; required?: boolean; auto?: string
}) {
  return (
    <label className="field">
      <input name={name} type={type} placeholder=" " required={required} autoComplete={auto} />
      <span>{label}{required && ' *'}</span>
    </label>
  )
}

// The four service areas, plus partnering/careers (this form replaced the old Work with us page)
const options = [
  ...serviceAreas.map((a) => ({ id: a.id, name: a.name })),
  { id: 'partnering', name: 'Partnering or careers' },
]

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [fileName, setFileName] = useState('')
  const [params] = useSearchParams()
  const [picked, setPicked] = useState<string[]>(() => {
    const s = params.get('service')
    return s && options.some((a) => a.id === s) ? [s] : []
  })
  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    // TODO: send the form data to an email service or backend.
    setSubmitted(true)
  }

  return (
    <div className="cp">
      <aside className="cp-side">
        <span className="cp-eyebrow">Let's talk</span>
        <h2>Tell us about your project</h2>
        <p>
          Planning a highway or transportation job, or need an extra set of
          experienced eyes on one already underway? Send us the details and
          someone from our team will get back to you.
        </p>
        <p>Want to partner with us or join the team? Use the same form.</p>
        <dl>
          <div>
            <dt>Call</dt>
            <dd><a href="tel:+17036468839">703.646.8839</a></dd>
          </div>
          <div>
            <dt>Write</dt>
            <dd><a href="mailto:info@tech-cm.com">info@tech-cm.com</a></dd>
          </div>
          <div>
            <dt>Visit</dt>
            <dd>
              1075 Garrisonville Road, Suite 108
              <br />
              Stafford, VA 22556
            </dd>
          </div>
        </dl>
      </aside>

      <form className="cp-form" onSubmit={handleSubmit}>
        <fieldset className="cp-services">
          <legend>What do you need help with?</legend>
          <div className="cp-pills">
            {options.map((a) => (
              <label key={a.id} className="pill-check">
                <input
                  type="checkbox"
                  name="services"
                  value={a.name}
                  checked={picked.includes(a.id)}
                  onChange={() => toggle(a.id)}
                />
                <span>{a.name}</span>
              </label>
            ))}
          </div>
          <small>Choose any that apply, or leave blank if you're not sure yet.</small>
        </fieldset>

        <div className="cp-two">
          <Field label="First name" name="firstName" required auto="given-name" />
          <Field label="Last name" name="lastName" required auto="family-name" />
        </div>
        <div className="cp-two">
          <Field label="Email" name="email" type="email" required auto="email" />
          <Field label="Phone" name="phone" type="tel" auto="tel" />
        </div>
        <Field label="Company" name="company" auto="organization" />

        <label className="field area">
          <textarea name="notes" rows={5} placeholder=" " required />
          <span>How can we help? *</span>
        </label>

        <label className="drop">
          <input
            type="file"
            name="attachments"
            multiple
            onChange={(e) => setFileName(
              Array.from(e.target.files ?? []).map((f) => f.name).join(', '),
            )}
          />
          <strong>{fileName || 'Attach drawings or documents'}</strong>
          <small>{fileName ? 'Click to change' : 'Click to browse'}</small>
        </label>

        <button type="submit">Send message</button>
        {submitted && (
          <p role="status" className="cp-note">
            This form isn't connected yet, so nothing was sent.
          </p>
        )}
      </form>
    </div>
  )
}

export default Contact
