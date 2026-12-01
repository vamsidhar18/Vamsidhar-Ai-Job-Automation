#!/usr/bin/env node
const fs = require('node:fs');
const SKILLS = {
  languages: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Go', 'Rust', 'C++', 'SQL'],
  backend: ['Spring Boot', 'FastAPI', 'Django', 'Flask', 'Node.js', 'REST', 'GraphQL', 'gRPC'],
  cloud: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
  data: ['Kafka', 'Spark', 'Airflow', 'PostgreSQL', 'Redis', 'Snowflake'],
  ai: ['PyTorch', 'TensorFlow', 'LangChain', 'RAG', 'LLM', 'scikit-learn']
};
function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9+#.]+/g, ' ').trim().replace(/\s+/g, ' ');
}
function matches(text, skill) {
  return (' ' + normalize(text) + ' ').includes(' ' + normalize(skill) + ' ');
}
function analyze(resume, job) {
  const required = Object.entries(SKILLS).flatMap(([category, skills]) =>
    skills.filter(skill => matches(job, skill)).map(skill => ({
      category, skill, found: matches(resume, skill)
    }))
  );
  const present = required.filter(x => x.found);
  const missing = required.filter(x => !x.found);
  return {
    matched: present.length, total: required.length,
    coverage: required.length ? Math.round(100 * present.length / required.length) : null,
    present, missing,
    notice: 'Keyword coverage is not an ATS score. Only claim skills you actually possess.'
  };
}
if (require.main === module) {
  if (process.argv.length !== 4) {
    console.error('Usage: node tools/skill-gap-analyzer.js resume.txt job.txt');
    process.exit(2);
  }
  try {
    console.log(JSON.stringify(analyze(fs.readFileSync(process.argv[2], 'utf8'),
      fs.readFileSync(process.argv[3], 'utf8')), null, 2));
  } catch (error) {
    console.error('Unable to read input files:', error.message);
    process.exit(1);
  }
}
module.exports = { analyze, matches, SKILLS };
