import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { SectionHeader } from "../components/SectionHeader";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@pureessence.com",
    href: "mailto:hello@pureessence.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 800 PUREESS",
    href: "tel:+18007873377",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "123 Natural Way, Green City, CA 90210",
    href: "https://maps.google.com/?q=Los+Angeles,CA",
  },
];

const subjects = [
  "Product Inquiry",
  "Order Support",
  "General Question",
  "Partnership",
] as const;

const socialLinks = [
  { icon: Twitter, label: "Twitter / X", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
];

type FormState = {
  fullName: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: FormState = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const { actor } = useActor(createActor);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubject = (val: string) => {
    setForm((prev) => ({ ...prev, subject: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      const combinedMessage = `Subject: ${form.subject}\n\n${form.message}`;
      if (actor) {
        await actor.submitContact(form.fullName, form.email, combinedMessage);
      }
      setSuccess(true);
      setForm(initialForm);
      toast.success("Message sent! We'll be in touch within 1 business day.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <SectionHeader
            title="Get In Touch"
            subtitle="Have a question about a product, an order, or just want to say hello? We'd love to hear from you."
            accent
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  Contact Information
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Reach us through any of the channels below. We're available
                  Monday–Friday, 9 AM – 6 PM PT.
                </p>
              </div>

              <div className="space-y-5">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 group"
                      data-ocid={`contact-info-${item.label.toLowerCase()}`}
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Static Map */}
              <div className="rounded-xl overflow-hidden border border-border shadow-subtle">
                <img
                  src="https://maps.googleapis.com/maps/api/staticmap?center=34.0522,-118.2437&zoom=13&size=600x300&markers=color:red%7C34.0522,-118.2437&key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY"
                  alt="Our location map"
                  className="w-full h-48 object-cover"
                  width={600}
                  height={300}
                />
              </div>

              {/* Social */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="w-10 h-10 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-smooth"
                        data-ocid={`social-link-${social.label.toLowerCase().replace(/[\s/]+/g, "-")}`}
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-2xl border border-border p-8 shadow-subtle">
                {success ? (
                  <div
                    className="text-center py-12 space-y-4"
                    data-ocid="contact-success"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                      <Mail className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Message Received!
                    </h3>
                    <p className="text-muted-foreground max-w-sm mx-auto">
                      Thank you for reaching out. Our team will get back to you
                      within 1 business day.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setSuccess(false)}
                      className="mt-2"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    data-ocid="contact-form"
                  >
                    <div>
                      <h2 className="font-display text-xl font-bold text-foreground mb-1">
                        Send Us a Message
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        We'll respond within 1 business day.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          name="fullName"
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="Jane Smith"
                          required
                          data-ocid="contact-input-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="jane@example.com"
                          required
                          data-ocid="contact-input-email"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Select
                        value={form.subject}
                        onValueChange={handleSubject}
                      >
                        <SelectTrigger
                          id="subject"
                          data-ocid="contact-select-subject"
                        >
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjects.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us how we can help..."
                        rows={5}
                        required
                        data-ocid="contact-input-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={submitting}
                      data-ocid="contact-submit"
                    >
                      {submitting ? "Sending…" : "Send Message"}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
