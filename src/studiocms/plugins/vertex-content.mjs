import { definePlugin } from 'studiocms/plugins';
import { CASE_STUDY_ICON_OPTIONS, VERTEX_BLOG_PAGE_TYPE, VERTEX_CASE_STUDY_PAGE_TYPE } from '../constants.js';

const MARKDOWN_EDITOR_COMPONENT = '/src/studiocms/editors/markdown-editor.astro';
const MARKDOWN_RENDERER_COMPONENT = '/src/studiocms/renderers/markdown-renderer.js';
const BLOG_API_ENDPOINT = '/src/studiocms/plugins/api/blog.ts';
const CASE_STUDY_API_ENDPOINT = '/src/studiocms/plugins/api/case-study.ts';

const trueFalseOptions = [
  { label: 'No', value: 'false' },
  { label: 'Yes', value: 'true' },
];

const iconOptions = CASE_STUDY_ICON_OPTIONS.map((value) => ({
  label: value,
  value,
}));

function input(name, label, options = {}) {
  return {
    input: 'input',
    name,
    label,
    ...options,
  };
}

function textarea(name, label, options = {}) {
  return {
    input: 'textarea',
    name,
    label,
    ...options,
  };
}

function select(name, label, options) {
  return {
    input: 'select',
    name,
    label,
    options,
  };
}

function row(name, label, fields) {
  return {
    input: 'row',
    name,
    label,
    fields,
  };
}

const blogPageType = {
  identifier: VERTEX_BLOG_PAGE_TYPE,
  label: 'Vertex Blog Post',
  description: 'Long-form article content rendered into the existing /blog frontend.',
  pageContentComponent: MARKDOWN_EDITOR_COMPONENT,
  rendererComponent: MARKDOWN_RENDERER_COMPONENT,
  apiEndpoint: BLOG_API_ENDPOINT,
  fields: [
    input('blog-category', 'Category', { required: true, placeholder: 'Brand Strategy' }),
    input('blog-author-name', 'Author Name', { required: true, placeholder: 'Elara West' }),
    input('blog-author-role', 'Author Role', { required: true, placeholder: 'Founder & CEO' }),
    input('blog-author-image', 'Author Image URL', {
      type: 'url',
      placeholder: 'https://...',
    }),
    textarea('blog-author-bio', 'Author Bio', {
      placeholder: 'Optional short bio shown below the article.',
    }),
    input('blog-image-alt', 'Hero Image Alt Text', {
      required: true,
      placeholder: 'Describe the article cover image',
    }),
    select('blog-featured', 'Featured Post', trueFalseOptions),
  ],
};

const caseStudyRows = [
  row('case-study-stat-1', 'Primary Stat', [
    input('case-study-stat-1-value', 'Value', { placeholder: '240%' }),
    input('case-study-stat-1-label', 'Label', { placeholder: 'Revenue increase' }),
  ]),
  row('case-study-stat-2', 'Secondary Stat', [
    input('case-study-stat-2-value', 'Value', { placeholder: '3x' }),
    input('case-study-stat-2-label', 'Label', { placeholder: 'Enterprise clients' }),
  ]),
  row('case-study-stat-3', 'Tertiary Stat', [
    input('case-study-stat-3-value', 'Value', { placeholder: '6mo' }),
    input('case-study-stat-3-label', 'Label', { placeholder: 'Timeline' }),
  ]),
  row('case-study-solution-1', 'Solution Item 1', [
    input('case-study-solution-1-title', 'Title', { placeholder: 'Brand Strategy' }),
    select('case-study-solution-1-icon', 'Icon', iconOptions),
    textarea('case-study-solution-1-desc', 'Description', {
      placeholder: 'Short description shown in the solution grid.',
    }),
  ]),
  row('case-study-solution-2', 'Solution Item 2', [
    input('case-study-solution-2-title', 'Title', { placeholder: 'Visual Identity' }),
    select('case-study-solution-2-icon', 'Icon', iconOptions),
    textarea('case-study-solution-2-desc', 'Description', {
      placeholder: 'Short description shown in the solution grid.',
    }),
  ]),
  row('case-study-solution-3', 'Solution Item 3', [
    input('case-study-solution-3-title', 'Title', { placeholder: 'Digital Presence' }),
    select('case-study-solution-3-icon', 'Icon', iconOptions),
    textarea('case-study-solution-3-desc', 'Description', {
      placeholder: 'Short description shown in the solution grid.',
    }),
  ]),
  row('case-study-result-1', 'Result 1', [
    input('case-study-result-1-num', 'Number', { placeholder: '240%' }),
    input('case-study-result-1-desc', 'Description', {
      placeholder: 'Revenue growth in 12 months post-launch',
    }),
  ]),
  row('case-study-result-2', 'Result 2', [
    input('case-study-result-2-num', 'Number', { placeholder: '3x' }),
    input('case-study-result-2-desc', 'Description', {
      placeholder: 'Enterprise deal closures within 6 months',
    }),
  ]),
  row('case-study-result-3', 'Result 3', [
    input('case-study-result-3-num', 'Number', { placeholder: '68%' }),
    input('case-study-result-3-desc', 'Description', {
      placeholder: 'Increase in inbound lead quality',
    }),
  ]),
];

const caseStudyPageType = {
  identifier: VERTEX_CASE_STUDY_PAGE_TYPE,
  label: 'Vertex Case Study',
  description: 'Structured case-study content rendered into the existing /case-studies frontend.',
  pageContentComponent: MARKDOWN_EDITOR_COMPONENT,
  rendererComponent: MARKDOWN_RENDERER_COMPONENT,
  apiEndpoint: CASE_STUDY_API_ENDPOINT,
  fields: [
    input('case-study-client', 'Client', { required: true, placeholder: 'Nexora' }),
    input('case-study-tagline', 'Tagline', {
      required: true,
      placeholder: 'How a struggling fintech startup became an enterprise-ready brand.',
    }),
    input('case-study-industry', 'Industry', {
      required: true,
      placeholder: 'Fintech / B2B',
    }),
    input('case-study-timeline', 'Timeline', {
      required: true,
      placeholder: '6 Months',
    }),
    textarea('case-study-services', 'Services', {
      placeholder: 'One service per line or comma separated',
    }),
    input('case-study-image-alt', 'Hero Image Alt Text', {
      required: true,
      placeholder: 'Describe the project hero image',
    }),
    select('case-study-featured', 'Featured Case Study', trueFalseOptions),
    textarea('case-study-overview-services', 'Overview Services Label', {
      placeholder: 'Brand, Design, Strategy',
    }),
    textarea('case-study-challenge', 'Challenge', {
      placeholder: 'Narrative copy for the challenge section.',
    }),
    textarea('case-study-challenge-points', 'Challenge Points', {
      placeholder: 'One challenge point per line',
    }),
    textarea('case-study-solution', 'Solution', {
      placeholder: 'Narrative copy for the solution section.',
    }),
    ...caseStudyRows,
    input('case-study-next-slug', 'Next Case Study Slug', {
      placeholder: 'Optional manual next-project slug',
    }),
  ],
};

export default function vertexContentPlugin() {
  return definePlugin({
    identifier: 'vertex-portfolio/content-types',
    name: 'Vertex Content Types',
    hooks: {
      'studiocms:rendering': ({ setRendering }) => {
        setRendering({
          pageTypes: [blogPageType, caseStudyPageType],
        });
      },
    },
  });
}
