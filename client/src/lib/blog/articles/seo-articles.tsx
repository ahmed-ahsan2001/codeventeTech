import {
  Callout,
  H2,
  InternalLink,
  Li,
  Ol,
  P,
  Table,
  Ul,
} from "@/components/blog/blog-article-body";

export function TallyVsErpnextPakistan() {
  return (
    <>
      <P>
        Many Pakistani businesses start on Tally because it is familiar, fast for accountants, and
        cheap to begin with. The question comes later: when does Tally stop being enough, and is
        ERPNext the right next step? This guide compares the two honestly.
      </P>

      <H2>What Tally does well</H2>
      <Ul>
        <Li>Quick voucher entry and a workflow accountants already know</Li>
        <Li>Solid core accounting, trial balance, and financial statements</Li>
        <Li>Low learning curve for small finance-only teams</Li>
      </Ul>

      <H2>Where businesses outgrow Tally</H2>
      <Ul>
        <Li>Sales, purchasing, and warehouse teams need to work in the same system, not in spreadsheets beside it</Li>
        <Li>You need multi-branch or multi-warehouse stock with real-time visibility</Li>
        <Li>You want role-based approvals, audit trails, and remote access for several users</Li>
        <Li>You need HR, payroll, CRM, or projects connected to accounting</Li>
        <Li>You want integrations with e-commerce, payment gateways, or custom reports</Li>
      </Ul>

      <H2>Tally vs ERPNext at a glance</H2>
      <Table
        headers={["Area", "Tally", "ERPNext"]}
        rows={[
          ["Core accounting", "Strong", "Strong"],
          ["Inventory & warehouses", "Basic to moderate", "Full stock, batches, serial numbers, multi-warehouse"],
          ["Manufacturing", "Limited", "BOMs, work orders, production planning"],
          ["HR & payroll", "Separate tools", "Built-in HR module"],
          ["Multi-user, web access", "Limited by setup", "Browser-based, role permissions"],
          ["Customization", "Limited", "Open-source, custom fields, workflows, apps"],
          ["Licensing", "Paid license", "No per-user license fee; implementation and hosting are the cost"],
        ]}
      />

      <Callout>
        <strong>Honest take:</strong> if you are a small team that only needs bookkeeping, Tally may be
        all you need. Moving to ERPNext makes sense when operations (stock, sales, purchasing, HR)
        are the bottleneck, not accounting alone.
      </Callout>

      <H2>Moving from Tally to ERPNext</H2>
      <Ol>
        <Li>Export your chart of accounts, parties, items, and opening balances</Li>
        <Li>Clean duplicates and inconsistent names before importing</Li>
        <Li>Run both systems in parallel for one closing cycle</Li>
        <Li>Train each team on the screens they will actually use</Li>
      </Ol>
      <P>
        See our{" "}
        <InternalLink href="/blog/migrate-excel-to-erp-software">data migration playbook</InternalLink>
        , the <InternalLink href="/erpnext-implementation">ERPNext implementation service</InternalLink>,
        or compare options on our{" "}
        <InternalLink href="/erp-software-pakistan">ERP software in Pakistan</InternalLink> page.
      </P>
    </>
  );
}

export function ErpnextHostingPakistan() {
  return (
    <>
      <P>
        Where you host ERPNext affects speed, security, cost, and who is responsible when something
        breaks. For businesses in Pakistan the main options are managed cloud, your own VPS, or an
        on-premise server.
      </P>

      <H2>The three hosting options</H2>
      <Table
        headers={["Option", "Best for", "Watch out for"]}
        rows={[
          ["Managed cloud hosting", "Most SMEs that want updates, backups, and monitoring handled", "Ongoing monthly fee; choose a provider with good support"],
          ["Self-managed VPS", "Teams with a technical person who can maintain servers", "You own patching, backups, and security"],
          ["On-premise server", "Strict data-control requirements or unreliable internet", "Hardware, power, backups, and remote access are your responsibility"],
        ]}
      />

      <H2>What to check before choosing</H2>
      <Ul>
        <Li><strong>Latency:</strong> pick a data center region close to your users</Li>
        <Li><strong>Backups:</strong> automated, off-server, and tested by actually restoring one</Li>
        <Li><strong>Security:</strong> HTTPS, firewall rules, two-factor login, and limited admin access</Li>
        <Li><strong>Upgrades:</strong> a plan for version updates and custom app compatibility</Li>
        <Li><strong>Internet reliability:</strong> if connectivity at your site is unstable, plan for it before going cloud-only</Li>
      </Ul>

      <H2>A practical recommendation</H2>
      <P>
        For most small and mid-size Pakistani companies, managed cloud hosting with daily off-site
        backups is the lowest-risk start. You can move to your own infrastructure later because
        ERPNext is open-source and your data stays portable.
      </P>
      <P>
        CodeVente sets up and supports hosting as part of{" "}
        <InternalLink href="/erpnext-implementation">ERPNext implementation</InternalLink>. For budgeting,
        read <InternalLink href="/blog/erpnext-implementation-cost-pakistan">what affects your ERPNext quote</InternalLink>.
      </P>
    </>
  );
}

export function ErpnextManufacturingPakistan() {
  return (
    <>
      <P>
        Small and mid-size manufacturers in Pakistan often run production on Excel sheets and paper
        job cards. That works until costing, stock, and delivery dates stop matching reality. ERPNext
        includes a manufacturing module designed to connect those pieces.
      </P>

      <H2>What the ERPNext manufacturing module covers</H2>
      <Ul>
        <Li><strong>Bill of Materials (BOM):</strong> the raw materials and operations behind each finished item</Li>
        <Li><strong>Work orders:</strong> planned production with material issue and finished goods receipt</Li>
        <Li><strong>Production planning:</strong> demand from sales orders turned into work and purchase plans</Li>
        <Li><strong>Stock and batches:</strong> raw material, WIP, and finished goods tracking</Li>
        <Li><strong>Costing:</strong> material and operation cost rolled into item valuation</Li>
        <Li><strong>Quality:</strong> inspections and records where your process needs them</Li>
      </Ul>

      <H2>Typical rollout order</H2>
      <Ol>
        <Li>Stock and items first: clean item master and opening balances</Li>
        <Li>Purchasing and sales: connect suppliers, customers, and invoicing</Li>
        <Li>BOMs and work orders on one product line as a pilot</Li>
        <Li>Roll out remaining product lines once the pilot numbers reconcile</Li>
      </Ol>

      <Callout>
        Manufacturing processes differ a lot between textiles, food, engineering, and packaging. We
        scope the workflow with you first and customize only where the standard module does not fit.
      </Callout>

      <P>
        Learn more about our{" "}
        <InternalLink href="/erpnext-implementation">ERPNext implementation process</InternalLink> or see
        the <InternalLink href="/erp-system-small-business">ERP system for small business</InternalLink>{" "}
        overview.
      </P>
    </>
  );
}

export function ErpImplementationChecklist() {
  return (
    <>
      <P>
        Most failed ERP projects fail on preparation, not software. Use this{" "}
        <strong>ERP implementation checklist</strong> before you sign with any vendor or start
        configuring a system — whether you are a distributor with multiple warehouses or a growing SME
        in Pakistan.
      </P>

      <H2>ERP implementation checklist for distributors &amp; trading companies</H2>
      <P>
        Importers, wholesalers, and multi-branch distributors usually need stock, purchasing, and finance
        in one place before vanity modules. Verify these before phase one:
      </P>
      <Ol>
        <Li>
          <strong>Item master:</strong> SKU codes, units, barcodes, brands, and default warehouses per
          branch
        </Li>
        <Li>
          <strong>Multi-warehouse rules:</strong> transfers, inter-branch pricing, and who can post stock
          movements
        </Li>
        <Li>
          <strong>Purchasing flow:</strong> indent → PO → GRN → supplier invoice — with approvals written
          down
        </Li>
        <Li>
          <strong>Sales flow:</strong> quotation, delivery note, invoice, and returns — matched to how
          drivers and cash counters actually work
        </Li>
        <Li>
          <strong>Opening stock:</strong> physical count schedule and who signs off before migration
        </Li>
        <Li>
          <strong>Reports:</strong> stock ageing, branch-wise sales, and gross margin — agreed with
          finance before go-live
        </Li>
      </Ol>
      <P>
        Trading teams often start from our{" "}
        <InternalLink href="/erp-software-pakistan">ERP solutions in Pakistan</InternalLink> hub or book a
        free audit on <InternalLink href="/contact">contact</InternalLink>.
      </P>

      <H2>Before you choose software</H2>
      <Ol>
        <Li>Write down the 5 to 10 problems you want the ERP to solve (stock mismatches, slow month-end close, approvals by WhatsApp)</Li>
        <Li>Map your current processes: quotation to cash, purchase to payment, stock in to out</Li>
        <Li>Name one internal owner with authority to make decisions</Li>
        <Li>List the reports management actually reads every month</Li>
      </Ol>

      <H2>Before you start implementation</H2>
      <Ol>
        <Li>Clean master data: customers, suppliers, items, chart of accounts</Li>
        <Li>Agree on the module scope for phase one and what waits for phase two</Li>
        <Li>Decide hosting and backup responsibility</Li>
        <Li>Plan user roles and permissions</Li>
      </Ol>

      <H2>Before go-live</H2>
      <Ol>
        <Li>Run a full test cycle with real transactions in a sandbox</Li>
        <Li>Reconcile opening balances and stock against your old records</Li>
        <Li>Train each team on its own workflow, not on the whole system</Li>
        <Li>Pick a go-live date at the start of a period, not mid-month</Li>
        <Li>Arrange hypercare support for the first weeks</Li>
      </Ol>

      <P>
        We run this process in every{" "}
        <InternalLink href="/erpnext-implementation">ERPNext implementation</InternalLink>, and you can
        request a free requirements audit via the{" "}
        <InternalLink href="/contact">contact page</InternalLink>. For platform choice, see{" "}
        <InternalLink href="/blog/best-erp-software-small-business-pakistan">best ERP software for small business in Pakistan</InternalLink>.
      </P>
    </>
  );
}
