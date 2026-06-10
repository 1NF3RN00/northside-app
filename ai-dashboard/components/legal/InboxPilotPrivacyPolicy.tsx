/**
 * InboxPilotPrivacyPolicy — Full privacy policy content
 */

import Link from "next/link";

import { StructuredCard } from "@/components/cards";
import { Heading, Label, Text } from "@/components/ui";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 space-y-4">
      <Heading level="title" as="h2">
        {title}
      </Heading>
      {children}
    </section>
  );
}

function Subsection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <Heading level="subtitle" as="h3">
        {title}
      </Heading>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-body text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function InboxPilotPrivacyPolicy() {
  return (
    <StructuredCard padding="lg" className="space-y-8">
      <div className="space-y-3 border-b border-glass-border pb-6">
        <Label tone="accent" size="sm">
          Legal
        </Label>
        <Heading level="hero" as="h1" className="text-3xl sm:text-hero">
          InboxPilot Privacy Policy
        </Heading>
        <Text variant="body">
          <strong className="text-foreground">Effective Date:</strong> May 26,
          2026
        </Text>
        <Text variant="body-lg" className="layout-prose">
          Northside Intelligence (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
          &ldquo;us&rdquo;) operates InboxPilot, an AI-powered email drafting
          assistant integrated with Gmail. This Privacy Policy explains how
          InboxPilot collects, uses, processes, and protects information when
          users access our website, services, and Chrome extension.
        </Text>
        <Text variant="body">
          By using InboxPilot, you agree to the practices described in this
          Privacy Policy.
        </Text>
      </div>

      <Section id="information-we-collect" title="1. Information We Collect">
        <Subsection title="Account Information">
          <Text variant="body">
            When you create or access an InboxPilot account, we may collect:
          </Text>
          <BulletList
            items={[
              "Email address",
              "Authentication information",
              "Account metadata",
              "User configuration and personalization settings",
            ]}
          />
        </Subsection>

        <Subsection title="User-Provided Business Context">
          <Text variant="body">
            Users may optionally provide information to improve AI-generated
            outputs, including:
          </Text>
          <BulletList
            items={[
              "Business descriptions",
              "Writing preferences",
              "Tone/personality preferences",
              'Custom instructions or "brain" context',
            ]}
          />
          <Text variant="body">
            This information is stored securely and used solely to improve
            generated drafts for the associated user account.
          </Text>
        </Subsection>

        <Subsection title="Gmail Content Processed During Use">
          <Text variant="body">
            When using InboxPilot within Gmail, the extension may access and
            process:
          </Text>
          <BulletList
            items={[
              "Email thread content",
              "Message body text",
              "Subject lines",
              "Recipient information",
              "User-entered prompts or instructions",
            ]}
          />
          <Text variant="body">
            This information is processed only for the purpose of generating
            email drafts and contextual responses.
          </Text>
          <Text variant="body">
            InboxPilot does not permanently store email thread content or
            generated drafts on our servers.
          </Text>
        </Subsection>
      </Section>

      <Section id="how-we-use-information" title="2. How We Use Information">
        <Text variant="body">We use collected information to:</Text>
        <BulletList
          items={[
            "Authenticate users",
            "Operate the InboxPilot extension",
            "Generate AI-assisted email drafts",
            "Personalize generated responses",
            "Maintain account access controls",
            "Prevent abuse and unauthorized access",
            "Improve reliability and security of the service",
          ]}
        />
      </Section>

      <Section id="ai-processing" title="3. AI Processing">
        <Text variant="body">
          InboxPilot uses artificial intelligence models provided by OpenAI to
          generate email drafts and contextual responses.
        </Text>
        <Text variant="body">When a generation request is submitted:</Text>
        <BulletList
          items={[
            "Relevant email thread context",
            "User prompts",
            "Optional personalization/brain context",
          ]}
        />
        <Text variant="body">
          may be transmitted securely to OpenAI for processing.
        </Text>
        <Text variant="body">
          We do not use user email content or generated drafts to train our own
          AI models.
        </Text>
        <Text variant="body">
          InboxPilot does not permanently store email thread content or
          generated drafts after processing is completed.
        </Text>
      </Section>

      <Section id="data-storage" title="4. Data Storage and Retention">
        <Text variant="body">
          InboxPilot stores limited account-related information necessary to
          operate the service.
        </Text>
        <Text variant="body">Stored information may include:</Text>
        <BulletList
          items={[
            "Account identifiers",
            "User configuration/preferences",
            "Optional business/personality context",
            "Access-control metadata",
          ]}
        />
        <Text variant="body">InboxPilot does not permanently retain:</Text>
        <BulletList
          items={[
            "Gmail thread content",
            "Generated drafts",
            "User prompts used for generation",
          ]}
        />
        <Text variant="body">
          Users may request deletion of their stored account information by
          contacting:{" "}
          <Link
            href="mailto:support@northsideintelligence.com"
            className="text-accent-muted underline-offset-2 hover:underline"
          >
            support@northsideintelligence.com
          </Link>
        </Text>
      </Section>

      <Section
        id="third-party-providers"
        title="5. Third-Party Service Providers"
      >
        <Text variant="body">
          InboxPilot relies on the following third-party infrastructure
          providers:
        </Text>
        <Subsection title="Supabase">
          <Text variant="body">
            Used for authentication and secure database infrastructure.
          </Text>
        </Subsection>
        <Subsection title="OpenAI">
          <Text variant="body">
            Used for AI-powered draft generation and contextual processing.
          </Text>
        </Subsection>
        <Subsection title="Vercel">
          <Text variant="body">
            Used for secure hosting and deployment infrastructure.
          </Text>
        </Subsection>
        <Text variant="body">
          These providers may process information only as necessary to operate
          InboxPilot services.
        </Text>
      </Section>

      <Section
        id="chrome-extension-permissions"
        title="6. Chrome Extension Permissions"
      >
        <Text variant="body">
          InboxPilot requests limited Chrome extension permissions necessary
          for operation.
        </Text>
        <Subsection title="Gmail Access">
          <Text variant="body">
            InboxPilot accesses Gmail pages in order to:
          </Text>
          <BulletList
            items={[
              "Read visible email thread context",
              "Generate contextual draft responses",
              "Insert generated drafts into Gmail compose interfaces",
            ]}
          />
        </Subsection>
        <Subsection title="Storage Permission">
          <Text variant="body">
            InboxPilot uses Chrome storage functionality to maintain
            authenticated session state and user configuration locally within the
            extension.
          </Text>
        </Subsection>
        <Text variant="body">
          InboxPilot does not access unrelated browsing activity or
          non-authorized websites.
        </Text>
      </Section>

      <Section
        id="website-dashboard-access"
        title="7. Website and Dashboard Access"
      >
        <Text variant="body">
          InboxPilot may access pages hosted on:
        </Text>
        <BulletList items={["northsideintelligence.com"]} />
        <Text variant="body">
          for authentication, onboarding, account configuration, and
          personalization settings.
        </Text>
        <Text variant="body">
          The primary extension interface and email-generation functionality
          operate within Gmail at:
        </Text>
        <BulletList items={["mail.google.com"]} />
      </Section>

      <Section id="data-sharing" title="8. Data Sharing">
        <Text variant="body">We do not sell user data.</Text>
        <Text variant="body">
          We do not share personal information with third parties except:
        </Text>
        <BulletList
          items={[
            "As necessary to operate InboxPilot services",
            "To comply with legal obligations",
            "To protect the security and integrity of the platform",
          ]}
        />
      </Section>

      <Section id="security" title="9. Security">
        <Text variant="body">
          We implement reasonable technical and organizational measures designed
          to protect user information, including:
        </Text>
        <BulletList
          items={[
            "Authenticated access controls",
            "Encrypted HTTPS communication",
            "Restricted production access",
            "Environment variable and credential protections",
            "Rate limiting and abuse prevention systems",
          ]}
        />
        <Text variant="body">
          However, no system can guarantee absolute security.
        </Text>
      </Section>

      <Section id="user-access" title="10. User Access and Approval">
        <Text variant="body">
          InboxPilot currently operates as a controlled-access beta service.
        </Text>
        <Text variant="body">
          Accounts are manually reviewed and approved before full access is
          granted.
        </Text>
        <Text variant="body">
          We reserve the right to suspend or revoke access to protect service
          integrity, security, or operational stability.
        </Text>
      </Section>

      <Section id="childrens-privacy" title="11. Children&apos;s Privacy">
        <Text variant="body">
          InboxPilot is not intended for use by individuals under the age of 13.
        </Text>
        <Text variant="body">
          We do not knowingly collect personal information from children.
        </Text>
      </Section>

      <Section id="policy-changes" title="12. Changes to This Privacy Policy">
        <Text variant="body">
          We may update this Privacy Policy periodically.
        </Text>
        <Text variant="body">Updated versions will be posted at:</Text>
        <Text variant="body">
          <Link
            href="/legal/inboxpilot-privacy"
            className="text-accent-muted underline-offset-2 hover:underline"
          >
            https://northsideintelligence.com/legal/inboxpilot-privacy
          </Link>
        </Text>
        <Text variant="body">
          Continued use of InboxPilot after changes become effective constitutes
          acceptance of the updated Privacy Policy.
        </Text>
      </Section>

      <Section id="contact" title="13. Contact Information">
        <Text variant="body">
          For questions, privacy requests, or support inquiries, contact:{" "}
          <Link
            href="mailto:support@northsideintelligence.com"
            className="text-accent-muted underline-offset-2 hover:underline"
          >
            support@northsideintelligence.com
          </Link>
        </Text>
      </Section>
    </StructuredCard>
  );
}
