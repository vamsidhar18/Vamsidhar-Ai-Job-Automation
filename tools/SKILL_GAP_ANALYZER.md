# Offline Skill Gap Analyzer

A privacy-first, dependency-free Node.js utility for comparing skill mentions in a resume and a job description. It does **not** call any API or upload documents.

## Requirements
Node.js 18 or newer.

## Run
Save your resume and job description as plain UTF-8 text files, then run:

```bash
node tools/skill-gap-analyzer.js resume.txt job.txt
```

The JSON result includes recognized skills from the job description, which are also mentioned in the resume, which are missing, and the percentage of recognized job skills mentioned in the resume.

**Keyword coverage is not an ATS score** and is not proof of skill proficiency. Do not claim skills you do not have.

## Tests

```bash
node --test tools/skill-gap-analyzer.test.js
```

## Limitations
The tool uses a curated vocabulary and simple normalized phrase matching. It may miss synonyms, inflections, and variations in punctuation. It does not read PDFs directly, infer expertise, or rank candidates.

## Contributing
Contributions are welcome! Useful improvements include adding tests for false positives, improving phrase matching, expanding the skill vocabulary, and adding optional local PDF text extraction. Please do not commit real resumes, credentials, or private job descriptions. See [CONTRIBUTING.md](../CONTRIBUTING.md).
