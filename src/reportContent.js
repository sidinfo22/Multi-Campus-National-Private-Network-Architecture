export const reportContent = {
  index: {
    eyebrow: 'Master Report',
    heroTitle: 'Summit Care Multi-Campus Private Network Infrastructure',
    heroText:
      'A fictional mock enterprise networking blueprint showing how Summit Care Medical Clinic can connect many campuses through Cisco Meraki Auto VPN, regional Meraki VPN hubs, Azure VPN Gateway, Azure route tables, private cloud services, and controlled sister-campus routing without exposing internal systems to the public internet.',
    heroMeta: [
      'Fictional Mock Company',
      'Cisco Meraki Auto VPN',
      'Regional Hub Architecture',
      'Azure VPN Gateway',
      'Private Campus Routing',
      'Cost & Risk Analysis',
    ],
    stats: [
      { value: '10.90.0.0/16', label: 'Azure cloud network and gateway VNet' },
      { value: '10.91.0.0/16', label: 'East regional campus supernet' },
      { value: '10.92.0.0/16', label: 'West regional campus supernet' },
      { value: 'Hub', label: 'Controlled regional private WAN model' },
    ],
    cards: [
      {
        title: 'Overview & Strategy',
        text: 'Define the business reason, regional hub model, campus VPN design, sister-campus communication pattern, and why the network avoids an unmanaged full mesh.',
        href: '/objectives',
      },
      {
        title: 'Architecture & Deployment',
        text: 'Detail Meraki campus setup, regional hub configuration, Azure VPN Gateway, IP planning, route advertisements, firewall rules, and validation checks.',
        href: '/deploy',
      },
      {
        title: 'Operations & Runbooks',
        text: 'Document monitoring, failover, change control, troubleshooting, packet-flow validation, route reviews, and day-to-day operations.',
        href: '/voip',
      },
      {
        title: 'Governance & Cost',
        text: 'Summarize budget planning, benefits, risks, compliance controls, operational blockers, and final recommendations for scaling the private network.',
        href: '/hippa',
      },
    ],
    sections: [
      {
        kicker: 'Mock Blueprint Notice',
        title: 'Summit Care Is A Fictional Portfolio Company',
        lead:
          'Summit Care Medical Clinic is used only as a virtual company for this infrastructure blueprint. The report does not represent a real healthcare company, real patient environment, real corporate tenant, or real production network. All domains, subnets, campus names, trust paths, and configuration examples are mock design values created for a portfolio-style project.',
      },
      {
        kicker: 'Purpose',
        title: 'A Nationwide Private Network For Sister Campuses',
        lead:
          'The project turns separate campus LANs into one governed private network fabric. Each campus keeps its local switching, VLANs, wireless, printers, voice, and user services, while Meraki VPN tunnels provide encrypted private paths to nearby regional hubs. Those hubs connect to Azure VPN Gateway so cloud workloads, centralized identity services, management tools, and approved sister-campus systems can communicate across the country.',
      },
      {
        kicker: 'Core Concept',
        title: 'Campus Spokes, Regional Hubs, And Azure As The Cloud Headend',
        kind: 'cards',
        items: [
          {
            title: 'Campus Meraki MX Spokes',
            body:
              'Each campus deploys a Cisco Meraki MX security appliance at the edge. The MX advertises local VLAN subnets into Meraki Auto VPN and builds encrypted tunnels to its assigned regional hub instead of requiring each campus to maintain manual VPN tunnels to every other location.',
          },
          {
            title: 'Regional Meraki VPN Hubs',
            body:
              'Neighboring cities connect to a stronger Meraki hub site such as Queens for the East region or Phoenix for the West region. The hub concentrates spoke traffic, applies firewall policy, summarizes routes, and provides the controlled path toward Azure.',
          },
          {
            title: 'Azure VPN Gateway',
            body:
              'Azure hosts the cloud VPN gateway inside a dedicated GatewaySubnet. The regional Meraki hubs establish site-to-site IPsec tunnels to Azure so campus traffic can reach cloud services and cloud-hosted services can route back to every approved campus subnet.',
          },
          {
            title: 'Private Routed Fabric',
            body:
              'The result behaves like a private WAN: campuses can reach approved sister-campus resources, Azure-hosted systems, domain controllers, monitoring services, backups, and management jump hosts while internet-bound traffic can still break out locally at each campus.',
          },
        ],
        callout:
          'Key idea: every campus joins the same private network fabric, but traffic still follows designed paths. Spokes talk to regional hubs, regional hubs talk to Azure, and policies decide which campuses and cloud subnets can actually communicate.',
      },
      {
        kicker: 'Traffic Model',
        title: 'Who Talks To Whom',
        kind: 'table',
        columns: ['Traffic Type', 'Path', 'Reason'],
        rows: [
          ['Campus to Azure', 'Campus MX -> Regional Meraki Hub -> Azure VPN Gateway', 'Gives users private access to cloud workloads, identity services, file services, monitoring, and management systems'],
          ['Campus to Sister Campus', 'Campus MX -> Regional Hub -> Azure or Inter-Hub Route -> Sister Campus Hub -> Sister Campus MX', 'Allows approved cross-campus communication without every spoke building tunnels to every other spoke'],
          ['Local Internet', 'Campus MX -> Local ISP', 'Keeps normal SaaS and web browsing local so Azure is not used as an unnecessary internet hairpin'],
          ['Administration', 'IT jump host or management subnet -> Azure VPN Gateway -> Regional Hub -> Campus MX/LAN', 'Centralizes infrastructure administration and keeps management paths auditable'],
        ],
      },
      {
        kicker: 'Target Outcomes',
        title: 'What This Project Proves',
        kind: 'split',
        items: [
          {
            title: 'Technical Objectives',
            points: [
              'Deploy Cisco Meraki MX VPN appliances at every campus edge.',
              'Group nearby cities behind regional Meraki VPN hubs to reduce tunnel sprawl.',
              'Connect each regional hub to Azure VPN Gateway using site-to-site IPsec.',
              'Advertise non-overlapping campus subnets into the private routing fabric.',
              'Allow approved sister-campus communication through route and firewall policy.',
              'Provide private cloud routing to Azure-hosted identity, monitoring, backup, and application workloads.',
              'Design for growth so new campuses can be added through a repeatable template.',
            ],
          },
          {
            title: 'Readiness Scores',
            metrics: [
              { label: 'Private WAN scalability', value: 93 },
              { label: 'Campus routing consistency', value: 91 },
              { label: 'Azure integration readiness', value: 89 },
              { label: 'Operational resilience', value: 86 },
            ],
          },
        ],
      },
    ],
  },
  objectives: {
    eyebrow: 'Section 1',
    heroTitle: 'Overview, Purpose & Regional Hub Strategy',
    heroText:
      'This section frames the fictional Summit Care Medical Clinic as a multi-campus national private network, explains why the Meraki regional hub model matters, and shows how Azure becomes the central cloud routing point without removing local campus autonomy.',
    sections: [
      {
        title: 'Purpose',
        lead:
          'The purpose of this mock project is to connect fictional Summit Care campuses into one private, encrypted, manageable network. The design supports sister-campus collaboration, centralized IT operations, Azure cloud workloads, identity traffic, backups, monitoring, and secure administration while keeping each campus simple enough for repeatable deployment.',
        kind: 'list',
        items: [
          'Create a nationwide private network across all campuses.',
          'Use Cisco Meraki Auto VPN so branch VPN deployment is dashboard-driven and repeatable.',
          'Place regional Meraki VPN hubs in major nearby cities so smaller campuses do not need complex VPN designs.',
          'Connect regional hubs to Azure VPN Gateway so Azure can reach all approved campus networks.',
          'Keep local campus services local while allowing approved private routing to sister campuses and cloud systems.',
          'Avoid overlapping private IP ranges so routing remains clean as new campuses are added.',
          'Document costs, operational risks, benefits, and growth considerations.',
        ],
      },
      {
        title: 'Mock Organization Naming',
        kind: 'table',
        columns: ['Design Item', 'Project Value', 'Purpose'],
        rows: [
          ['Network program name', 'Summit Care Multi-Campus Private Network Infrastructure', 'Portfolio name for the full mock Meraki and Azure VPN initiative'],
          ['Azure network', 'SCAZ-HUB-VNET', 'Central cloud VNet containing VPN Gateway, management subnet, monitoring, and shared services'],
          ['East regional hub', 'SC-QUEENS-MX-HUB', 'Meraki hub for Queens, Manhattan, Brooklyn, Newark, and nearby campuses'],
          ['West regional hub', 'SC-PHOENIX-MX-HUB', 'Meraki hub for Phoenix, Dallas, Denver, Los Angeles, and nearby campuses'],
          ['Shared routing model', 'Campus Spoke -> Regional Hub -> Azure Gateway', 'Standard packet path for private cloud access and controlled cross-campus communication'],
        ],
      },
      {
        title: 'Why A Regional Hub Model',
        kind: 'cards',
        items: [
          {
            title: 'Less Tunnel Sprawl',
            body:
              'A pure full mesh gets messy as the campus count grows. Regional hubs let each campus maintain a small number of logical VPN relationships while still gaining private reachability to the rest of Summit Care.',
          },
          {
            title: 'Cleaner Operations',
            body:
              'IT can monitor and troubleshoot the hubs first. If several nearby campuses lose cloud connectivity, the hub path, ISP circuit, or Azure tunnel becomes the first place to inspect instead of chasing every campus independently.',
          },
          {
            title: 'Policy Control Point',
            body:
              'Regional hubs are natural places to apply VPN firewall rules, summarize subnets, document allowed east-west traffic, and control which internal services are reachable from each campus group.',
          },
          {
            title: 'Cloud-Ready Network',
            body:
              'Azure VPN Gateway becomes the cloud headend for workloads, identity services, jump hosts, monitoring, and backup systems. Summit Care can add cloud services without redesigning every campus.',
          },
        ],
      },
      {
        title: 'Communication Principles',
        kind: 'table',
        columns: ['Principle', 'Design Decision', 'Security Meaning'],
        rows: [
          ['No overlapping subnets', 'Every campus receives a unique /24 or larger site allocation', 'Prevents route ambiguity and avoids NAT workarounds'],
          ['Least-needed routing', 'Only required campus, hub, and Azure prefixes are advertised', 'Reduces unnecessary reachability and troubleshooting noise'],
          ['Firewall before trust', 'VPN reachability does not automatically mean application authorization', 'Private network access is treated as transport, not permission'],
          ['Local breakout for internet', 'General web traffic exits from the local campus ISP', 'Protects Azure VPN bandwidth and avoids needless cloud hairpinning'],
          ['Cloud routing documented', 'Azure local network gateways, route tables, and UDRs are kept current', 'Prevents asymmetric routing and broken return paths'],
        ],
      },
      {
        title: 'Identity Trust And SSO Layer',
        lead:
          'The private network carries the traffic, but identity decides who can actually sign in. This design keeps the old master-leaf idea from the Azure hybrid identity project: a central cloud-connected master identity domain lives in Azure, each campus keeps its own local domain, and one-way trusts let approved global users authenticate at other campuses without turning every campus into a fully trusted peer.',
        kind: 'table',
        columns: ['Layer', 'Example Name', 'Function'],
        rows: [
          ['Azure master identity domain', 'SCGLOBAL.LOCAL', 'Central AD DS authority for traveling staff, executives, IT, shared service accounts, and global groups'],
          ['Microsoft Entra tenant', 'summitcare.org', 'Cloud identity, Microsoft 365 sign-in, SSO, MFA, Conditional Access, audit logs, and password reset workflows'],
          ['East campus leaf domains', 'SCQNS.LOCAL, SCMAN.LOCAL, SCBKLYN.LOCAL, SCNWRK.LOCAL', 'Local campus users, local devices, local GPOs, local resources, and campus-specific administration'],
          ['West campus leaf domains', 'SCPHX.LOCAL, SCDAL.LOCAL, SCDEN.LOCAL, SCLAX.LOCAL', 'Local campus identity boundaries for western campus operations'],
          ['Trust direction', 'Campus leaf -> SCGLOBAL.LOCAL', 'Campus domains trust the Azure master domain for global users, but the master domain does not trust leaf campuses back'],
        ],
      },
      {
        title: 'How Campus Sign-In Works',
        kind: 'timeline',
        items: [
          'A global user signs in at a sister campus using a UPN such as sdaniel@summitcare.org.',
          'The campus workstation contacts its local campus domain controller first, such as SCDAL.LOCAL in Dallas.',
          'The Dallas domain controller recognizes the UPN suffix or trusted domain path belongs to the Azure master domain.',
          'Because SCDAL.LOCAL has an outgoing one-way trust to SCGLOBAL.LOCAL, the authentication request follows the private VPN path from Dallas to Phoenix, then to Azure VPN Gateway, then to the Azure-hosted master domain controllers.',
          'SCGLOBAL validates the user and returns the authentication result to the campus domain controller.',
          'The campus still applies local authorization: only approved global groups can log on, access printers, reach file shares, or administer systems at that campus.',
          'Microsoft Entra provides SSO, MFA, Conditional Access, and cloud app access for the same user identity after sync is configured.',
        ],
      },
      {
        title: 'Example Packet Flow',
        kind: 'timeline',
        items: [
          'A user at the Dallas campus opens an internal application hosted in Azure.',
          'The Dallas Meraki MX sees the destination belongs to the Azure 10.90.0.0/16 private network.',
          'The MX encrypts the packet into Meraki Auto VPN and sends it to the Phoenix regional hub.',
          'The Phoenix hub forwards the packet through its site-to-site IPsec tunnel to Azure VPN Gateway.',
          'Azure route tables send the packet to the application subnet, and return traffic follows the matching route back through the gateway.',
          'Firewall rules and application controls decide whether the session is allowed beyond basic network reachability.',
        ],
      },
    ],
  },
  deploy: {
    eyebrow: 'Section 2',
    heroTitle: 'Meraki VPN, Azure Gateway, IP Scheme & Deployment',
    heroText:
      'This section documents the build: IP addressing, Meraki MX campus setup, regional hub configuration, Azure VPN Gateway creation, IPsec tunnel parameters, route advertisements, and validation steps.',
    sections: [
      {
        title: 'Private IP Addressing Plan',
        lead:
          'The design uses a clean private addressing model so every route is predictable. Azure owns 10.90.0.0/16, the East region owns 10.91.0.0/16, and the West region owns 10.92.0.0/16. Each campus receives a non-overlapping subnet block that can be summarized at the regional level.',
        kind: 'table',
        columns: ['Network Zone', 'CIDR', 'Example Systems'],
        rows: [
          ['Azure hub VNet', '10.90.0.0/16', 'VPN Gateway, management jump hosts, monitoring, shared services, identity systems'],
          ['Azure shared services subnet', '10.90.10.0/24', 'Management servers, monitoring collectors, automation hosts, internal DNS'],
          ['Azure application subnet', '10.90.20.0/24', 'Private applications, file services, backup targets, internal APIs'],
          ['Azure GatewaySubnet', '10.90.254.0/27', 'Azure VPN Gateway instances and public gateway IPs'],
          ['East regional supernet', '10.91.0.0/16', 'Queens hub, Manhattan, Brooklyn, Newark, Boston expansion'],
          ['West regional supernet', '10.92.0.0/16', 'Phoenix hub, Dallas, Denver, Los Angeles, Seattle expansion'],
        ],
      },
      {
        title: 'Campus And Hub Subnet Assignments',
        kind: 'table',
        columns: ['Region', 'Site', 'Subnet', 'Role'],
        rows: [
          ['East', 'Queens Hub', '10.91.0.0/24', 'Regional Meraki hub, local campus LAN, Azure tunnel endpoint'],
          ['East', 'Manhattan Campus', '10.91.10.0/24', 'Campus spoke routed through Queens'],
          ['East', 'Brooklyn Campus', '10.91.20.0/24', 'Campus spoke routed through Queens'],
          ['East', 'Newark Campus', '10.91.30.0/24', 'Campus spoke routed through Queens'],
          ['West', 'Phoenix Hub', '10.92.0.0/24', 'Regional Meraki hub, local campus LAN, Azure tunnel endpoint'],
          ['West', 'Dallas Campus', '10.92.10.0/24', 'Campus spoke routed through Phoenix'],
          ['West', 'Denver Campus', '10.92.20.0/24', 'Campus spoke routed through Phoenix'],
          ['West', 'Los Angeles Campus', '10.92.30.0/24', 'Campus spoke routed through Phoenix'],
        ],
      },
      {
        title: 'Local Campus Network Build',
        lead:
          'Every Summit Care campus starts with a clean local LAN before VPN or cloud routing is enabled. The campus network must have predictable VLANs, gateway IPs, DHCP scopes, DNS settings, switch trunks, wireless SSIDs, and management access so Meraki Auto VPN can advertise stable networks into the private WAN.',
        kind: 'table',
        columns: ['Local Component', 'Example Configuration', 'Purpose'],
        rows: [
          ['Meraki MX edge', 'MX appliance with WAN1 primary ISP, WAN2 secondary ISP or LTE where available', 'Firewall, SD-WAN edge, DHCP relay or local DHCP, Auto VPN termination, security policy'],
          ['Core switch', 'Meraki MS or Cisco Catalyst stack with uplinks to MX and access switches', 'Local VLAN routing or layer 2 aggregation depending on campus size'],
          ['User VLAN', 'VLAN 10, 10.91.10.0/24 at Manhattan or 10.92.10.0/24 at Dallas', 'Workstations, laptops, and normal staff endpoints'],
          ['Voice VLAN', 'VLAN 20, local /24 or /25 carved from the campus block', 'IP phones and voice devices with QoS policy'],
          ['Server VLAN', 'VLAN 30, small static range inside the campus block', 'Local domain controller, print server, file cache, or application server if needed'],
          ['Wireless staff VLAN', 'VLAN 40 mapped to secure staff SSID', 'Authenticated wireless access for managed devices'],
          ['Guest VLAN', 'VLAN 50 with internet-only access', 'Excluded from Auto VPN so guest traffic never enters the private network'],
          ['Management VLAN', 'VLAN 99 with restricted admin access', 'Switch, AP, printer, UPS, and infrastructure management addresses'],
        ],
      },
      {
        title: 'Campus LAN Configuration Steps',
        kind: 'timeline',
        items: [
          'Rack and cable the Meraki MX, core switch, access switches, wireless APs, ISP handoff, UPS, and any local servers.',
          'Configure the MX WAN interface with static ISP information when available, including public IP, subnet mask, default gateway, and ISP DNS for outside resolution.',
          'Create campus VLAN interfaces on the MX or routed core, using the approved Summit Care IP plan and reserving static ranges for servers, printers, infrastructure, and network appliances.',
          'Create DHCP scopes for user, voice, wireless, and guest VLANs, with DHCP options for DNS, default gateway, NTP, voice options, and domain suffixes where required.',
          'Set internal DNS for production VLANs to the local campus domain controller first, then Azure-hosted SCGLOBAL DNS as a conditional or secondary path where appropriate.',
          'Configure switch uplinks as trunks carrying approved VLANs and access ports as role-based ports for workstations, phones, printers, APs, and management devices.',
          'Create staff and guest SSIDs, map them to the correct VLANs, and block guest wireless from RFC1918 private ranges.',
          'Validate local routing, DHCP leases, DNS lookup, internet breakout, printer access, and local server access before enabling VPN advertisement.',
        ],
      },
      {
        title: 'Cisco Meraki Campus Spoke Setup',
        kind: 'timeline',
        items: [
          'Claim the campus MX appliance in the Meraki Dashboard and place it in the correct organization and network.',
          'Configure WAN uplinks with static public IPs where available, or document dynamic ISP behavior if static addressing is not provided.',
          'Create campus VLANs such as users, voice, printers, servers, wireless, and management with non-overlapping subnets.',
          'Enable site-to-site VPN and set the campus network type to spoke.',
          'Select the assigned regional hub, such as SC-QUEENS-MX-HUB for East campuses or SC-PHOENIX-MX-HUB for West campuses.',
          'Advertise only the campus VLANs that need private routing. Guest Wi-Fi and public-only networks should stay excluded.',
          'Apply VPN firewall rules so only approved traffic reaches Azure and sister-campus networks.',
          'Verify Auto VPN status, latency, loss, public IP detection, NAT traversal, and route table entries.',
        ],
      },
      {
        title: 'Meraki Dashboard GUI Workflow',
        kind: 'table',
        columns: ['Dashboard Area', 'Configuration Action', 'Expected Result'],
        rows: [
          ['Organization -> Inventory', 'Claim the MX, MS switches, and MR access points by serial number', 'Summit Care devices are available to assign to the correct campus network'],
          ['Organization -> Configuration templates', 'Create a campus template for baseline VLANs, firewall rules, traffic shaping, alerting, and Auto VPN defaults', 'New campuses inherit a repeatable standard instead of being hand-built from scratch'],
          ['Network-wide -> Configure -> General', 'Set campus name, local time zone, tags, and address', 'Dashboard reporting and alerting identify the campus clearly'],
          ['Security & SD-WAN -> Configure -> Addressing & VLANs', 'Enable VLANs and create local VLAN interfaces with correct subnets and DHCP settings', 'The MX knows the local routed networks that may later be advertised into VPN'],
          ['Security & SD-WAN -> Configure -> Site-to-site VPN', 'Set type to spoke, select the regional hub, and include only approved local networks', 'Campus routes appear in Auto VPN and point toward the assigned hub'],
          ['Security & SD-WAN -> Configure -> Firewall', 'Create outbound, VPN, and inter-VLAN rules for least-needed access', 'Guest and restricted VLANs stay isolated while production networks can reach approved services'],
          ['Security & SD-WAN -> Monitor -> VPN status', 'Check tunnel state, route table, latency, loss, and NAT traversal', 'The campus shows healthy encrypted connectivity to the regional hub'],
        ],
      },
      {
        title: 'Regional Meraki Hub Setup',
        kind: 'timeline',
        items: [
          'Deploy hub MX appliances with reliable power, redundant WAN circuits, and warm-spare high availability where budget allows.',
          'Set the hub network type to hub in Meraki site-to-site VPN settings.',
          'Add local hub subnets and allow the hub to receive route advertisements from campus spokes.',
          'Build the non-Meraki site-to-site IPsec tunnel from the hub MX to Azure VPN Gateway.',
          'Advertise Azure private ranges to the campus spokes through the hub path.',
          'Configure VPN firewall rules for campus-to-campus and campus-to-Azure traffic.',
          'Document the hub public IPs, shared keys, IKE/IPsec parameters, advertised prefixes, and failover behavior.',
          'Test spoke-to-hub, hub-to-Azure, and spoke-to-Azure packet flows before onboarding more campuses.',
        ],
      },
      {
        title: 'Regional Hub Equipment And Core Design',
        kind: 'table',
        columns: ['Hub Element', 'Recommended Design', 'Reason'],
        rows: [
          ['Meraki MX hub pair', 'Two appropriately sized MX appliances in warm-spare HA', 'Keeps regional VPN service available if one appliance fails'],
          ['ISP circuits', 'Two diverse business circuits with static public IPs', 'Supports failover and gives Azure stable peer addresses'],
          ['Core switching', 'Redundant Meraki MS or Cisco Catalyst core switches', 'Provides resilient local switching for the hub campus and management networks'],
          ['Local server segment', 'Small server VLAN for local DC, monitoring collector, or cache if needed', 'Keeps regional services near spokes while Azure remains the main shared-services hub'],
          ['Management segment', 'Restricted management VLAN with jump-host-only access', 'Protects Meraki, switch, UPS, and infrastructure administration'],
          ['Routing boundary', 'Hub MX handles Auto VPN and Azure IPsec, while core switch may run local OSPF/static routes internally', 'Separates LAN routing from private WAN termination cleanly'],
        ],
      },
      {
        title: 'Azure VPN Gateway Build',
        kind: 'table',
        columns: ['Azure Component', 'Recommended Configuration', 'Purpose'],
        rows: [
          ['Virtual network', 'SCAZ-HUB-VNET 10.90.0.0/16', 'Central private cloud network for shared services and VPN termination'],
          ['GatewaySubnet', '10.90.254.0/27 or larger', 'Required subnet where Azure deploys VPN Gateway instances'],
          ['VPN Gateway SKU', 'VpnGw1AZ for smaller pilots, VpnGw2AZ or higher for production growth', 'Controls throughput, tunnel scale, resiliency, and cost'],
          ['Public IP', 'Static, standard SKU', 'Public endpoint used by Meraki hubs for IPsec tunnels'],
          ['Local network gateway', 'One object per regional Meraki hub', 'Represents the hub public IP and on-premises address prefixes'],
          ['Connection', 'Route-based site-to-site IPsec with strong shared key', 'Creates encrypted tunnel between Azure and each regional hub'],
          ['Route tables', 'UDRs for campus prefixes where needed', 'Ensures Azure subnets know how to return traffic to campus networks'],
        ],
      },
      {
        title: 'Azure Cloud Network And VM Build',
        kind: 'table',
        columns: ['Azure Resource', 'Summit Care Mock Configuration', 'Purpose'],
        rows: [
          ['Resource group', 'RG-SC-HUB-NETWORK', 'Container for the hub VNet, VPN Gateway, public IPs, route tables, NSGs, and monitoring'],
          ['Hub VNet', 'SCAZ-HUB-VNET, 10.90.0.0/16', 'Central Azure private network that all regional hubs route toward'],
          ['Identity subnet', '10.90.10.0/24', 'SCGLOBAL domain controllers, DNS, and identity support servers'],
          ['Application subnet', '10.90.20.0/24', 'Private internal applications reachable from campuses over VPN'],
          ['Management subnet', '10.90.30.0/24', 'Jump hosts, monitoring tools, admin workstations, and automation hosts'],
          ['GatewaySubnet', '10.90.254.0/27', 'Required subnet for Azure VPN Gateway instances'],
          ['Static public IP', 'Standard SKU static public IP on Azure VPN Gateway', 'Stable VPN peer IP for Meraki regional hub tunnels'],
          ['Azure VMs', 'SCGLOBAL-DC01 10.90.10.10, SCGLOBAL-DC02 10.90.10.11, SC-MGMT01 10.90.30.10', 'Mock cloud servers for identity, DNS, management, and validation'],
          ['Network security groups', 'Subnet-level allow rules for required AD, DNS, management, monitoring, and app ports', 'Prevents VPN reachability from becoming unrestricted server access'],
          ['Route tables', 'UDRs for 10.91.0.0/16 and 10.92.0.0/16 pointing to the virtual network gateway', 'Ensures Azure workloads know how to return traffic to campuses'],
        ],
      },
      {
        title: 'Azure Network Configuration Checklist',
        kind: 'timeline',
        items: [
          'Create the Azure resource group for the network hub, such as RG-SC-HUB-NETWORK.',
          'Create SCAZ-HUB-VNET with address space 10.90.0.0/16.',
          'Create subnets for shared services, identity/domain controllers, management jump hosts, monitoring, application workloads, and GatewaySubnet.',
          'Deploy Azure VPN Gateway into GatewaySubnet using a route-based gateway SKU sized for the pilot or production rollout.',
          'Create a static standard public IP for the VPN Gateway and record it in the VPN design document.',
          'Create one local network gateway for each Meraki regional hub, including the hub public IP and on-premises address prefixes.',
          'Create site-to-site VPN connections from Azure VPN Gateway to each Meraki hub using matching IPsec/IKE settings and long shared keys stored in a vault.',
          'Attach route tables to Azure subnets so 10.91.0.0/16 and 10.92.0.0/16 return through the virtual network gateway.',
          'Configure NSGs to allow only approved campus-to-cloud ports such as DNS, Kerberos, LDAP/LDAPS, RDP from jump hosts, monitoring, backup, and application ports.',
          'Enable VPN Gateway diagnostics, connection logs, metrics, alerts, and Network Watcher flow visibility where required.',
        ],
      },
      {
        title: 'Azure VM Configuration Steps',
        kind: 'timeline',
        items: [
          'Deploy SCGLOBAL-DC01 and SCGLOBAL-DC02 as Windows Server VMs in the Azure identity subnet with static private IP addresses.',
          'Promote the VMs into the mock SCGLOBAL.LOCAL Active Directory domain and configure AD-integrated DNS.',
          'Set Azure VNet DNS servers to the SCGLOBAL domain controller IPs so Azure workloads can resolve internal Summit Care names.',
          'Deploy SC-MGMT01 as a management jump host in the management subnet and restrict RDP/SSH access to approved admin source ranges.',
          'Install monitoring agents and enable Azure diagnostics for VMs, VPN Gateway, public IPs, and network security groups.',
          'Create backup policies or recovery vault settings for key Azure VMs if the mock project includes continuity documentation.',
          'Validate that Azure VMs can reach campus domain controllers, hub MX inside addresses, and approved campus test hosts over the VPN path.',
        ],
      },
      {
        title: 'Azure And Meraki IPsec Parameters',
        kind: 'table',
        columns: ['Setting', 'Design Choice', 'Notes'],
        rows: [
          ['VPN type', 'Route-based IPsec/IKE', 'Preferred for Azure VPN Gateway and multiple private prefixes'],
          ['IKE version', 'IKEv2 where supported', 'Stronger modern default than IKEv1'],
          ['Encryption', 'AES256', 'Aligns with common enterprise VPN standards'],
          ['Integrity', 'SHA256', 'Use matching settings on Azure and Meraki'],
          ['Diffie-Hellman group', 'Group 14 or stronger where supported', 'Improves key exchange strength'],
          ['Perfect Forward Secrecy', 'Enabled when supported by both sides', 'Protects historical sessions if a key is compromised later'],
          ['Shared key', 'Long random secret stored in a password vault', 'Rotate during major changes or suspected exposure'],
        ],
      },
      {
        title: 'Meraki Dashboard Configuration Checklist',
        kind: 'table',
        columns: ['Configuration Area', 'Campus Spoke Setting', 'Regional Hub Setting'],
        rows: [
          ['Network role', 'Site-to-site VPN mode set to spoke', 'Site-to-site VPN mode set to hub'],
          ['Hub selection', 'Select nearest regional hub such as Queens or Phoenix', 'Accept spokes from assigned campuses'],
          ['Local networks', 'Advertise only production VLANs that need private routing', 'Advertise hub LANs and Azure-reachable networks as designed'],
          ['Non-Meraki VPN peer', 'Usually none at the spoke layer', 'Azure VPN Gateway public IP configured as non-Meraki peer'],
          ['Firewall rules', 'Limit campus access to required Azure and sister-campus services', 'Control inter-campus and campus-to-cloud traffic centrally'],
          ['Uplink design', 'Primary ISP, optional secondary ISP or LTE', 'Dual ISP strongly preferred with HA MX pair where budget allows'],
          ['Monitoring', 'Track Auto VPN status, loss, latency, uplinks, and device health', 'Track spoke tunnel health plus Azure tunnel status'],
        ],
      },
      {
        title: 'Routing, Route Exchange And OSPF Design',
        lead:
          'Summit Care uses Meraki Auto VPN route advertisement for most campus-to-hub reachability and Azure local network gateway prefixes for cloud return paths. OSPF can still be part of the local hub/core design, but it should be introduced deliberately so dynamic routing does not advertise unintended routes into the private WAN.',
        kind: 'table',
        columns: ['Routing Area', 'Recommended Method', 'Design Notes'],
        rows: [
          ['Campus VLANs to MX', 'Static VLAN interfaces or routed core default route to MX', 'Small campuses can let the MX route VLANs directly; larger campuses can route on the core and send default/private traffic to the MX'],
          ['Campus spokes to regional hub', 'Meraki Auto VPN route advertisement', 'The spoke advertises selected local VLANs to the assigned hub through the Meraki dashboard'],
          ['Hub LAN to hub MX', 'Static routes or OSPF between core switch/router and MX where supported by the selected design', 'Useful when the hub has internal routed networks behind a core switch'],
          ['Hub to Azure', 'Non-Meraki IPsec VPN plus Azure local network gateway prefixes', 'Azure learns which on-premises prefixes belong behind each Meraki hub from the configured local network gateway'],
          ['Azure subnets to campuses', 'Azure UDRs to virtual network gateway', 'Azure workloads return traffic for 10.91.0.0/16 and 10.92.0.0/16 through Azure VPN Gateway'],
          ['OSPF boundary', 'Optional OSPF at hub/core, not required for every campus', 'Keep OSPF scoped to hub LAN routing or concentrator designs; do not let guest, lab, or management-only routes leak into the WAN'],
          ['Route summarization', 'Summarize East as 10.91.0.0/16 and West as 10.92.0.0/16 where practical', 'Makes Azure route tables and hub documentation easier to manage'],
        ],
        callout:
          'Important design note: Meraki Auto VPN does not require OSPF for normal spoke-to-hub operation. OSPF is best documented as an optional hub/core routing tool, while Meraki dashboard route advertisement and Azure gateway route configuration carry the main private WAN design.',
      },
      {
        title: 'Campus Master-Leaf Trust Setup',
        lead:
          'Trust setup depends on the private network being healthy first. DNS, routing, firewall policy, and time synchronization must work before Active Directory trusts or SSO testing will be reliable.',
        kind: 'timeline',
        items: [
          'Deploy Azure-hosted domain controllers for SCGLOBAL.LOCAL in the 10.90.10.0/24 identity subnet.',
          'Configure internal DNS in Azure and confirm SCGLOBAL domain controllers resolve correctly from Azure management hosts.',
          'Allow required AD DS traffic from campus domain controllers to Azure domain controllers across the VPN path, including DNS, Kerberos, LDAP/LDAPS, RPC, SMB, and global catalog where required.',
          'Create DNS conditional forwarders on each campus domain so SCGLOBAL.LOCAL resolves to the Azure domain controller IPs.',
          'Confirm time sync across campuses and Azure because Kerberos authentication is time-sensitive.',
          'From each campus domain, create an outgoing one-way trust to SCGLOBAL.LOCAL.',
          'Do not create direct campus-to-campus trusts unless a specific business case is approved.',
          'Create global groups in SCGLOBAL for roles such as Global-Clinicians, Traveling-Staff, Network-Admins, and Helpdesk-Roaming.',
          'Add those SCGLOBAL groups to local campus groups only where sign-in or resource access is approved.',
          'Test with one pilot global user at one pilot campus before enabling the model nationwide.',
        ],
      },
      {
        title: 'End-To-End Communication Flow',
        kind: 'timeline',
        items: [
          'A Summit Care workstation receives an IP address from the local campus DHCP scope and uses the local campus gateway for routing.',
          'For local traffic, the workstation stays inside the campus LAN, reaching printers, phones, access points, and local servers without touching Azure.',
          'For approved sister-campus traffic, the local MX recognizes the destination as a private VPN route and encrypts the packet into Meraki Auto VPN toward the regional hub.',
          'For Azure traffic, the regional hub forwards the packet through the site-to-site IPsec tunnel to Azure VPN Gateway.',
          'Azure route tables deliver the packet to the target subnet, such as identity, application, or management.',
          'Return traffic follows Azure UDRs back to Azure VPN Gateway, then to the correct regional Meraki hub, then to the original campus spoke.',
          'Authentication traffic follows the same private path when campus domain controllers contact SCGLOBAL domain controllers for trust referrals, DNS, Kerberos, LDAP, or global catalog services.',
        ],
      },
      {
        title: 'SSO And Cross-Campus User Access',
        kind: 'table',
        columns: ['Access Scenario', 'Required Configuration', 'Expected Behavior'],
        rows: [
          ['Microsoft 365 and cloud apps', 'Sync SCGLOBAL identities to Microsoft Entra with matching UPN suffixes, MFA, and Conditional Access', 'User signs in once with cloud identity and receives SSO to approved cloud apps'],
          ['Global user at sister campus workstation', 'Campus trusts SCGLOBAL and local GPO allows approved global group logon', 'User can sign in at the sister campus while local-only users remain restricted'],
          ['Local campus user at another campus', 'No campus-to-campus trust and deny-logon GPOs for local-only users', 'Local-only user cannot roam into another campus by default'],
          ['Admin access to campus devices', 'Privileged SCGLOBAL group added to local admin or delegated support groups with MFA-protected admin process', 'IT can support campuses over the private network without shared local passwords'],
          ['Cloud-hosted internal application', 'Azure app uses Entra SSO or AD-integrated auth and routes privately through Azure VPN Gateway', 'Approved campus users access the app over private IP paths with identity enforcement'],
        ],
      },
      {
        title: 'Route Advertisement Rules',
        kind: 'cards',
        items: [
          {
            title: 'Campus To Hub',
            body:
              'Campus MX appliances advertise only private production VLANs that need access to Azure or sister-campus services. Guest, lab, and public-only VLANs are excluded from VPN advertisement.',
          },
          {
            title: 'Hub To Azure',
            body:
              'Each regional hub presents its campus supernet or specific campus prefixes to Azure through the local network gateway. Azure must know how to return traffic to every campus that should be reachable.',
          },
          {
            title: 'Azure To Campus',
            body:
              'Azure route tables send 10.91.0.0/16 and 10.92.0.0/16 traffic to the virtual network gateway. Application subnets and management subnets should share consistent return routes.',
          },
          {
            title: 'Campus To Campus',
            body:
              'Sister-campus routing is enabled only where required. Firewall policy should restrict sensitive systems so private reachability does not become uncontrolled east-west movement.',
          },
        ],
        callout:
          'Validation target: a workstation in Dallas should reach an approved Azure private IP and an approved sister-campus service, but it should not reach guest networks, management-only devices, or restricted server VLANs.',
      },
    ],
  },
  voip: {
    eyebrow: 'Section 3',
    heroTitle: 'Operations, Monitoring, Failover & Runbooks',
    heroText:
      'This section explains how the national private network is operated after deployment: monitoring, failover testing, route validation, troubleshooting, change control, and evidence collection.',
    sections: [
      {
        title: 'Daily Monitoring Workflow',
        lead:
          'A private network is only valuable if it stays observable. Operations should combine Meraki Dashboard health, Azure VPN metrics, route checks, ISP status, alerting, and user-impact validation.',
        kind: 'timeline',
        items: [
          'Review Meraki Dashboard VPN status for every campus and regional hub.',
          'Check Auto VPN tunnel health, latency, packet loss, NAT type, uplink status, and device availability.',
          'Review Azure VPN Gateway tunnel status, ingress/egress throughput, tunnel flaps, and gateway health metrics.',
          'Confirm that monitoring collectors can reach key campus infrastructure such as MX appliances, switches, access points, domain controllers, and servers.',
          'Review help desk tickets for symptoms that map to route changes, ISP degradation, DNS failures, or hub outages.',
          'Record tunnel health and major events as operational evidence for audits and post-incident reviews.',
        ],
      },
      {
        title: 'Failover Design',
        kind: 'cards',
        items: [
          {
            title: 'Dual ISP At Hubs',
            body:
              'Regional hubs should use two diverse ISP circuits. If one circuit fails, the hub keeps VPN service alive through the secondary uplink and Meraki Auto VPN reconverges.',
          },
          {
            title: 'Warm-Spare MX Pair',
            body:
              'Hub locations should use an HA pair where possible. One MX acts as active, the spare is ready to assume traffic if the active unit fails.',
          },
          {
            title: 'Azure Zone-Redundant Gateway',
            body:
              'For production, an availability-zone capable VPN Gateway SKU improves cloud-side resiliency and lowers the chance that one Azure infrastructure event breaks all private routing.',
          },
          {
            title: 'Documented Alternate Paths',
            body:
              'Critical campuses should have a documented temporary path, such as LTE backup or a secondary regional hub assignment, for emergency operations.',
          },
        ],
      },
      {
        title: 'Troubleshooting Runbook',
        kind: 'table',
        columns: ['Symptom', 'Likely Area', 'First Checks'],
        rows: [
          ['One campus cannot reach Azure', 'Campus MX, local ISP, spoke VPN', 'Check MX uplinks, Auto VPN status, advertised VLANs, and VPN firewall rules'],
          ['All East campuses cannot reach Azure', 'Queens hub or Azure tunnel', 'Check Queens hub WAN, non-Meraki VPN tunnel, Azure connection status, and local network gateway prefixes'],
          ['Azure can reach East but not West', 'West hub route or tunnel', 'Check Phoenix public IP, shared key, IPsec parameters, and Azure route table entries for 10.92.0.0/16'],
          ['Campus can ping but app fails', 'Firewall, DNS, or application policy', 'Check DNS resolution, allowed ports, server firewall, and application authorization'],
          ['Inter-campus traffic takes wrong path', 'Route advertisement or summary conflict', 'Check overlapping prefixes, route priority, hub selection, and Azure UDRs'],
          ['VPN flaps during business hours', 'ISP quality, MTU, NAT traversal, device load', 'Review loss/latency graphs, event logs, firmware, CPU, and WAN failover events'],
        ],
      },
      {
        title: 'Change Control Rules',
        kind: 'list',
        items: [
          'Never add a campus subnet until it is checked for overlap against the full national IP plan.',
          'Record every route advertisement, VPN firewall rule, local network gateway prefix, and Azure UDR change.',
          'Pilot route changes with one campus or test VLAN before applying them to a whole region.',
          'Schedule tunnel parameter changes during maintenance windows because IPsec renegotiation may interrupt traffic.',
          'Keep current shared keys in a secure vault and do not paste them into tickets or screenshots.',
          'Export or screenshot pre-change Meraki and Azure VPN status so rollback has a known-good reference.',
        ],
      },
      {
        title: 'Validation Tests',
        kind: 'table',
        columns: ['Test', 'Command Or Tool', 'Expected Result'],
        rows: [
          ['Campus to Azure private IP', 'ping, Test-NetConnection, or application login', 'Allowed Azure services respond through the VPN path'],
          ['Azure to campus device', 'Azure VM ping or TCP test to campus server', 'Return path reaches the campus through the correct regional hub'],
          ['Sister-campus service access', 'TCP test from one campus to approved remote service', 'Only approved ports and destinations are reachable'],
          ['Blocked VLAN test', 'Attempt access from guest or restricted VLAN', 'Traffic is denied or never advertised into VPN'],
          ['Hub failover test', 'Disconnect primary hub WAN during maintenance window', 'VPN reconverges on secondary WAN or HA peer within expected time'],
          ['Route inventory review', 'Meraki route table and Azure effective routes', 'Prefixes match the documented IP plan with no surprise routes'],
        ],
      },
      {
        title: 'Identity And Trust Validation Tests',
        kind: 'table',
        columns: ['Test', 'Command Or Tool', 'Expected Result'],
        rows: [
          ['Campus DNS to Azure master domain', 'nslookup SCGLOBAL.LOCAL and domain controller SRV lookups', 'Campus domain controllers resolve Azure-hosted master domain controllers'],
          ['Domain trust health', 'Active Directory Domains and Trusts or nltest /domain_trusts', 'Each campus shows the expected one-way trust to SCGLOBAL'],
          ['Secure channel and DC discovery', 'nltest /dsgetdc:SCGLOBAL.LOCAL from campus DC', 'Campus can locate a master domain controller through the VPN path'],
          ['Global user sign-in', 'Pilot workstation logon using global UPN', 'Approved global user signs in at sister campus and receives correct policies'],
          ['Local user restriction', 'Attempt logon using a local-only user from another campus', 'Access is denied unless explicitly approved'],
          ['Cloud SSO', 'Microsoft 365 or Entra-integrated app sign-in', 'User receives MFA/Conditional Access challenge and SSO to approved apps'],
        ],
      },
      {
        title: 'Ongoing Operations',
        kind: 'table',
        columns: ['Workflow', 'Operational Action', 'Validation'],
        rows: [
          ['New campus onboarding', 'Assign subnet, claim MX, configure VLANs, set spoke mode, pick hub, advertise approved routes', 'Campus reaches Azure and approved sister-campus services'],
          ['New Azure workload', 'Place workload in approved subnet, update NSGs and UDRs, confirm gateway return path', 'Campus users reach the private workload without public exposure'],
          ['Policy update', 'Modify VPN firewall rules at campus or hub level', 'Allowed traffic succeeds and restricted traffic remains blocked'],
          ['Firmware maintenance', 'Schedule Meraki firmware upgrades by region', 'Tunnels return healthy and no campus remains offline'],
          ['Quarterly review', 'Review routes, inactive sites, costs, tunnel health, and firewall policy', 'Documentation matches production behavior'],
        ],
      },
    ],
  },
  hippa: {
    eyebrow: 'Section 4',
    heroTitle: 'Governance, Budget, Benefits, Risks & Final Recommendations',
    heroText:
      'This closing section explains the value of the national private network, estimates cost categories, identifies operational risks, and provides final recommendations for a scalable Meraki and Azure VPN architecture.',
    sections: [
      {
        title: 'Budget Categories',
        kind: 'table',
        columns: ['Cost Area', 'What To Budget', 'Planning Notes'],
        rows: [
          ['Meraki MX appliances', 'One MX per campus, plus larger hub MX models and HA spares for regional hubs', 'Size by throughput, VPN tunnel count, security feature use, and expected growth'],
          ['Meraki licensing', 'Enterprise or Advanced Security licenses for every MX', 'Advanced Security increases cost but adds security features such as IDS/IPS and content controls'],
          ['ISP circuits', 'Primary and secondary internet at hubs, primary internet at campuses, optional LTE backup', 'Hub circuits need stronger SLA, bandwidth, and diversity than small campus circuits'],
          ['Azure VPN Gateway', 'Hourly gateway charge plus data transfer', 'VpnGw1AZ can fit pilots; production may need VpnGw2AZ or higher for throughput and resiliency'],
          ['Azure public IP and logging', 'Static public IP, Log Analytics, Network Watcher, diagnostic storage', 'Operational visibility is not free but saves time during incidents'],
          ['Implementation labor', 'Design, staging, cabling, dashboard configuration, Azure deployment, testing, documentation', 'Repeatable templates reduce cost after the first few campus deployments'],
          ['Operations', 'Monitoring, firmware management, change control, quarterly reviews, incident response', 'Budget ongoing time, not just initial hardware and cloud spend'],
        ],
      },
      {
        title: 'Example Budget Shape',
        lead:
          'Exact pricing depends on MX model, license tier, bandwidth, Azure region, gateway SKU, and ISP contracts. A realistic plan separates one-time capital-style purchases from monthly recurring spend so leadership understands both deployment cost and long-term run rate.',
        kind: 'table',
        columns: ['Phase', 'Typical Spend Type', 'Cost Driver'],
        rows: [
          ['Pilot', '2 hubs, 3 to 5 campuses, one Azure VPN Gateway', 'Validates routing, Meraki templates, Azure tunnel behavior, monitoring, and operations'],
          ['Regional rollout', 'Add campus MX units, licenses, ISP upgrades, and hub HA', 'Expands the repeatable pattern across nearby sister campuses'],
          ['National rollout', 'Multiple regional hubs, stronger Azure gateway SKU, more logging and support coverage', 'Adds scale, redundancy, and operational process'],
          ['Steady state', 'Licenses, Azure gateway hours, ISP bills, monitoring, maintenance labor', 'The ongoing cost of keeping the private network reliable'],
        ],
      },
      {
        title: 'Business And Technical Benefits',
        kind: 'cards',
        items: [
          {
            title: 'Private Nationwide Connectivity',
            body:
              'Campuses can securely reach shared services, sister-campus applications, Azure workloads, management systems, and centralized infrastructure without publishing those systems to the internet.',
          },
          {
            title: 'Repeatable Campus Deployment',
            body:
              'Meraki templates and the regional hub pattern make new campus onboarding predictable: assign subnet, ship MX, apply template, select hub, validate routes, and document.',
          },
          {
            title: 'Cloud Integration',
            body:
              'Azure VPN Gateway gives Summit Care a stable private path to cloud applications, identity services, backup platforms, monitoring, and future hybrid-cloud projects.',
          },
          {
            title: 'Operational Visibility',
            body:
              'Meraki Dashboard and Azure monitoring provide practical visibility into tunnel health, uplink status, latency, packet loss, route changes, and gateway performance.',
          },
        ],
      },
      {
        title: 'Risks And Mitigations',
        kind: 'table',
        columns: ['Risk', 'Impact', 'Mitigation'],
        rows: [
          ['Regional hub failure', 'All spokes in that region may lose Azure and sister-campus reachability', 'Use HA MX pairs, dual ISP circuits, tested failover, and a temporary alternate hub plan'],
          ['Azure VPN Gateway bottleneck', 'Cloud access slows or drops during high traffic periods', 'Choose the right SKU, monitor throughput, avoid unnecessary internet hairpinning, and scale when utilization trends rise'],
          ['Overlapping campus subnets', 'Routes become ambiguous and traffic goes to the wrong place or fails entirely', 'Maintain a central IP registry and block deployment until subnet review is complete'],
          ['Too-broad east-west access', 'A compromised campus can probe more internal systems than necessary', 'Use VPN firewall rules, segmentation, least-needed routes, and application authentication'],
          ['Weak shared-key handling', 'Tunnel credentials could be exposed in tickets, screenshots, or documents', 'Use a password vault, rotate keys, and restrict access to VPN configuration'],
          ['Poor documentation', 'Troubleshooting becomes slow and risky after staff changes', 'Maintain current diagrams, route tables, tunnel settings, circuit inventory, and rollback plans'],
          ['ISP instability', 'VPN tunnels flap even when Meraki and Azure are configured correctly', 'Buy diverse circuits at hubs, monitor packet loss, and escalate with evidence from dashboard graphs'],
        ],
      },
      {
        title: 'Security And Compliance Controls',
        kind: 'list',
        items: [
          'Encrypt campus-to-hub and hub-to-Azure traffic with IPsec VPN.',
          'Restrict VPN route advertisements to production networks that actually need private access.',
          'Use VPN firewall rules to control campus-to-campus and campus-to-cloud traffic.',
          'Keep management networks separate from normal user VLANs.',
          'Log Azure VPN Gateway diagnostics and Meraki VPN events for incident review.',
          'Use named administrator accounts, MFA, and role-based dashboard access for Meraki and Azure portals.',
          'Review routes, firewall rules, administrator access, and inactive networks on a recurring schedule.',
        ],
      },
      {
        title: 'Final Summary',
        lead:
          'The final design creates a scalable national private network without forcing every campus into a fragile manual tunnel mesh. Each campus uses Cisco Meraki MX as a spoke, nearby cities connect into regional Meraki hubs, the hubs establish secure IPsec tunnels to Azure VPN Gateway, and Azure route tables provide return paths to approved campus prefixes. This lets sister campuses communicate over private routes, lets Azure-hosted services reach campuses, and gives IT a consistent way to add new sites. The strongest production version includes non-overlapping IP space, hub HA, dual ISP links, Azure zone-redundant VPN Gateway, documented firewall rules, monitored tunnel health, and clear budget ownership for hardware, licenses, cloud gateway cost, circuits, and operations.',
      },
    ],
  },
};
