export const pagePathByFile = {
  'index.html': '/',
  'objectives.html': '/objectives',
  'assets.html': '/deploy',
  'deploy.html': '/deploy',
  'diagrams.html': '/deploy',
  'segmentation.html': '/deploy',
  'voip.html': '/voip',
  'cloud.html': '/deploy',
  'programming.html': '/voip',
  'cybersecurity.html': '/hippa',
  'hippa.html': '/hippa',
  'strategies.html': '/objectives',
};

export const pages = [
  {
    slug: 'index',
    route: '/',
    fileName: 'index.html',
    title: 'Summit Care Multi-Campus Private Network Infrastructure | Meraki Azure VPN',
  },
  {
    slug: 'objectives',
    route: '/objectives',
    fileName: 'objectives.html',
    title: 'Overview, Purpose & Regional Hub Strategy | Summit Care Private Network',
  },
  {
    slug: 'deploy',
    route: '/deploy',
    fileName: 'deploy.html',
    title: 'Meraki VPN, Azure Gateway & IP Scheme | Summit Care Private Network',
  },
  {
    slug: 'voip',
    route: '/voip',
    fileName: 'voip.html',
    title: 'Operations, Monitoring & Failover Runbooks | Summit Care Private Network',
  },
  {
    slug: 'hippa',
    route: '/hippa',
    fileName: 'hippa.html',
    title: 'Governance, Budget, Risks & Recommendations | Summit Care Private Network',
  },
];
