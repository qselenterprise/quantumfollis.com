import type { Metadata } from "next";
import Link from "next/link";
import DocPage from "@/components/DocPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Your Data — Quantum Follis and QSEL Authenticator",
  description:
    "How to remove a Quantum Follis vault from a phone and ask QSEL Enterprise to delete the records on our servers.",
};

const MAIL_SUBJECT = encodeURIComponent("Delete my data");

export default function DeleteDataPage() {
  return (
    <DocPage title="Delete Your Data">
      <p>
        This page covers Quantum Follis and QSEL Authenticator, both by QSEL
        Enterprise. You do not need the app installed to ask for deletion.
      </p>

      <h2>Before you delete</h2>
      <p>
        Move your funds out first, or export your wallet keys. We do not hold
        your keys. Once the vault is gone from your phone, we cannot bring it
        back or reach the funds in it.
      </p>

      <h2>Ask us to delete the records on our servers</h2>
      <p>
        Email{" "}
        <a href={`mailto:${SUPPORT_EMAIL}?subject=${MAIL_SUBJECT}`}>{SUPPORT_EMAIL}</a>{" "}
        with the subject “Delete my data”. Include your vault id or your public
        wallet address, and the app you used. If you set a recovery email,
        write from that address, so we can tell the request is yours. Never
        send a private key, PIN or passphrase.
      </p>

      <h2>What we delete</h2>
      <ul>
        <li>The vault record: vault id, public keys and roles of its wallets.</li>
        <li>The recovery contact: your verified email and push token.</li>
        <li>Our cached copy of your pairing with the authenticator.</li>
        <li>Your tax report records.</li>
        <li>Your Orbit records: plan, settings and trades.</li>
        <li>Family Trader invites, with the names you entered.</li>
      </ul>

      <h2>What stays</h2>
      <ul>
        <li>
          Everything on a public blockchain, such as sends, swaps, pairing,
          session and guardian records. Nobody can delete those.
        </li>
        <li>
          Records we need to prevent fraud, finish a fee, or meet the law, for
          as long as that need lasts. This includes our own accounting records
          of the fees you paid.
        </li>
      </ul>

      <h2>Remove the data on your phone</h2>
      <ul>
        <li>
          Quantum Follis: open Settings and choose Delete Vault. This removes
          the vault from that phone. It does not delete the records on our
          servers, so send the email as well.
        </li>
        <li>
          QSEL Authenticator: uninstall the app. Its keys exist only on that
          phone and are removed with it.
        </li>
      </ul>

      <p>
        More detail is in the <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </DocPage>
  );
}
