import InfoRow from "./InfoRow";
import Section from "./Section";

const WhoisDetails = ({ whois, domain }) => (
  <div className="flex flex-col">
    <Section title="Domain information">
      <InfoRow label="Domain name" value={whois.domain || domain} />
      <InfoRow label="Registry domain ID" value={whois.domain_id} />
      <InfoRow label="Registered on" value={whois.create_date ? new Date(whois.create_date).toLocaleString("en-US") : ""} />
      <InfoRow label="Updated on" value={whois.update_date ? new Date(whois.update_date).toLocaleString("en-US") : ""} />
      <InfoRow label="Expires on" value={whois.expire_date ? new Date(whois.expire_date).toLocaleString("en-US") : ""} />
      <InfoRow label="Status" value={whois.status} />
      <InfoRow label="DNSSEC" value={whois.dnssec || "false"} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-1">
        <div className="text-sm font-semibold text-[#1D1E20]">Name servers</div>
        <div className="text-base text-[#1D1E20] sm:col-span-2 break-words flex flex-col">
          {whois.nameservers?.map((ns, idx) => (
            <span key={idx}>{ns}</span>
          ))}
        </div>
      </div>
    </Section>

    <Section title="Registrar details">
      <InfoRow label="Name" value={whois.registrar?.name} />
      <InfoRow label="IANA ID" value={whois.registrar?.id || "-"} />
      <InfoRow label="WHOIS server" value={whois.whois_server} />
      <InfoRow label="Abuse contact email" value={whois.registrar?.email || "-"} />
      <InfoRow label="Abuse contact phone" value={whois.registrar?.phone || "-"} />
    </Section>

    <Section title="Registrant contacts">
      <InfoRow label="Name" value={whois.registrant?.name} />
      <InfoRow label="Organization" value={whois.registrant?.organization} />
      <InfoRow label="Street" value={whois.registrant?.street_address} />
      <InfoRow label="City" value={whois.registrant?.city} />
      <InfoRow label="State/Province" value={whois.registrant?.region} />
      <InfoRow label="Postal code" value={whois.registrant?.zip_code} />
      <InfoRow label="Country" value={whois.registrant?.country} />
      <InfoRow label="Phone" value={whois.registrant?.phone} />
      <InfoRow label="Email" value={whois.registrant?.email} />
    </Section>

    <Section title="Technical contacts">
      <InfoRow label="Name" value={whois.tech?.name} />
      <InfoRow label="Organization" value={whois.tech?.organization} />
      <InfoRow label="Street" value={whois.tech?.street_address} />
      <InfoRow label="City" value={whois.tech?.city} />
      <InfoRow label="State/Province" value={whois.tech?.region} />
      <InfoRow label="Postal code" value={whois.tech?.zip_code} />
      <InfoRow label="Country" value={whois.tech?.country} />
      <InfoRow label="Phone" value={whois.tech?.phone} />
      <InfoRow label="Email" value={whois.tech?.email} />
    </Section>

    <Section title="Notice">
      <div className="text-sm text-gray-800">
        This domain is registered with {whois.registrar?.name || "the registrar"}.
      </div>
    </Section>

    <Section title="Raw RDAP registry data" className={"border-b-0"}>
      <pre className="text-xs text-gray-700 whitespace-pre-wrap break-all bg-gray-50 p-4 rounded-lg mt-2">
        {JSON.stringify(whois.raw_data || whois, null, 2)}
      </pre>
    </Section>
  </div>
);

export default WhoisDetails;
