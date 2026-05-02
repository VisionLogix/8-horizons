import type {
  Horizon,
  HorizonCaseStudy,
  HorizonColorToken,
  HorizonFactor,
  HorizonInfluence,
  HorizonPractice,
  HorizonQuestion,
  HorizonResource,
  PopularRelationshipBook,
} from "@/types/horizon";
import type { HorizonContentSeed } from "@/content-pack/codex-ready/types/horizon-content-seed";

type SectionName =
  | "Summary"
  | "Explanation"
  | "Common Factors"
  | "Key Factors"
  | "Key Concepts"
  | "Everyday Relatable Examples"
  | "Everyday Examples"
  | "Key Questions"
  | "Key Practices"
  | "Common Challenges"
  | "Tools and Resources"
  | "Case Studies or Scenarios"
  | "Impact of Neglect"
  | "Measurement Indicators"
  | "How This Horizon Shapes Others"
  | "How This Horizon Shapes the Others"
  | "How Other Horizons Shape This Horizon"
  | "Popular Relationship Books";

const sectionNames: SectionName[] = [
  "Summary",
  "Explanation",
  "Common Factors",
  "Key Factors",
  "Key Concepts",
  "Everyday Relatable Examples",
  "Everyday Examples",
  "Key Questions",
  "Key Practices",
  "Common Challenges",
  "Tools and Resources",
  "Case Studies or Scenarios",
  "Impact of Neglect",
  "Measurement Indicators",
  "How This Horizon Shapes Others",
  "How This Horizon Shapes the Others",
  "How Other Horizons Shape This Horizon",
  "Popular Relationship Books",
];

const iconNames: Record<number, string> = {
  1: "Eye",
  2: "Moon",
  3: "HeartHandshake",
  4: "RefreshCw",
  5: "Activity",
  6: "ListChecks",
  7: "Landmark",
  8: "Globe2",
};

const accentTokens: Record<string, HorizonColorToken> = {
  teal: "gold",
  indigo: "coral",
  emerald: "teal",
  violet: "gold",
  amber: "sage",
  coral: "teal",
  sapphire: "sage",
  rose: "gold",
};

const colorFallbacks: Record<string, HorizonColorToken> = {
  teal: "teal",
  indigo: "violet",
  emerald: "sage",
  violet: "violet",
  amber: "amber",
  coral: "coral",
  sapphire: "teal",
  rose: "coral",
};

function cleanText(value: string) {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/â€™/g, "'")
    .replace(/â€œ|â€/g, '"')
    .replace(/â€“|â€”/g, "-")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getSection(markdown: string, sectionName: SectionName) {
  const cleaned = cleanText(markdown);
  const aliases =
    sectionName === "Everyday Examples"
      ? ["Everyday Examples", "Everyday Relatable Examples"]
      : sectionName === "Common Factors"
        ? ["Common Factors", "Key Factors", "Key Concepts"]
        : sectionName === "Summary"
          ? ["Summary", "Explanation"]
          : sectionName === "How This Horizon Shapes Others"
            ? ["How This Horizon Shapes Others", "How This Horizon Shapes the Others"]
            : [sectionName];
  const startMatch = aliases
    .map((alias) => ({ alias, index: cleaned.search(new RegExp(`(^|\\n)${escapeRegExp(alias)}:\\s*`, "i")) }))
    .filter((entry) => entry.index >= 0)
    .sort((a, b) => a.index - b.index)[0];

  if (!startMatch) {
    return "";
  }

  const startHeading = cleaned.slice(startMatch.index).match(new RegExp(`${escapeRegExp(startMatch.alias)}:\\s*`, "i"));
  const contentStart = startMatch.index + (startHeading?.[0].length ?? startMatch.alias.length + 1);
  const nextIndexes = sectionNames
    .filter((name) => name !== startMatch.alias)
    .map((name) => cleaned.slice(contentStart).search(new RegExp(`\\n${escapeRegExp(name)}:\\s*`, "i")))
    .filter((index) => index >= 0);
  const contentEnd = nextIndexes.length ? contentStart + Math.min(...nextIndexes) : cleaned.length;

  return cleanText(cleaned.slice(contentStart, contentEnd));
}

function getLeadSummary(markdown: string) {
  const cleaned = cleanText(markdown);
  const firstSectionIndex = sectionNames
    .map((name) => cleaned.search(new RegExp(`(^|\\n)${escapeRegExp(name)}:\\s*`, "i")))
    .filter((index) => index >= 0)
    .sort((a, b) => a - b)[0];
  const lead = firstSectionIndex ? cleaned.slice(0, firstSectionIndex) : cleaned;
  const paragraphs = lead
    .split(/\n{2,}|\n/)
    .map(cleanText)
    .filter((paragraph) => paragraph && !/^Horizon \d+/i.test(paragraph));

  return paragraphs[1] ?? paragraphs[0] ?? "";
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function splitItems(section: string) {
  return section
    .split(/\n{2,}|\n(?=[A-Z0-9"'-])/)
    .map((item) => cleanText(item.replace(/^[-*]\s*/, "")))
    .filter(Boolean);
}

function parseFactors(section: string): HorizonFactor[] {
  return splitItems(section).map((item, index) => {
    const [label, ...rest] = item.split(":");
    const description = rest.join(":").trim();
    return {
      id: slugify(label || `factor-${index + 1}`),
      label: cleanText(label || `Factor ${index + 1}`),
      description: description || item,
    };
  });
}

function parseQuestions(section: string): HorizonQuestion[] {
  return splitItems(section).map((question, index) => ({
    id: slugify(question) || `question-${index + 1}`,
    question,
    intent: "Use this inquiry to clarify what this horizon is revealing in the relationship.",
  }));
}

function parsePractices(section: string, horizonSlug: string): HorizonPractice[] {
  const items = splitItems(section).filter((item) => !/^Horizon \d+ Practices$/i.test(item));
  return items.slice(0, 16).map((item, index) => {
    const [rawTitle, ...rest] = item.split(":");
    const hasTitle = rest.length > 0 && rawTitle.length < 80;
    const title = hasTitle ? cleanText(rawTitle) : `Practice ${index + 1}`;
    const description = hasTitle ? cleanText(rest.join(":")) : item;

    return {
      id: `${horizonSlug}-${slugify(title) || `practice-${index + 1}`}`,
      practiceId: `${horizonSlug}-${slugify(title) || `practice-${index + 1}`}`,
      title,
      description,
      frequency: "As appropriate for this horizon",
    };
  });
}

function parseResources(section: string): HorizonResource[] {
  return splitItems(section).map((item, index) => ({
    id: slugify(item) || `resource-${index + 1}`,
    title: item.split(":")[0] || `Resource ${index + 1}`,
    type: "external",
    summary: item,
  }));
}

function parseCaseStudies(section: string): HorizonCaseStudy[] {
  return splitItems(section).map((item, index) => ({
    id: slugify(item.slice(0, 60)) || `case-study-${index + 1}`,
    title: item.split(".")[0] || `Case Study ${index + 1}`,
    summary: item,
    reflectionPrompt: "What does this scenario reveal about this horizon in your own relationship?",
  }));
}

function parseInfluences(section: string): HorizonInfluence[] {
  return splitItems(section)
    .map((item) => {
      const match = item.match(/Horizon\s+(\d+)/i);
      if (!match) {
        return null;
      }

      return {
        horizonId: Number(match[1]),
        summary: item,
      };
    })
    .filter((item): item is HorizonInfluence => Boolean(item));
}

function parseBooks(section: string): PopularRelationshipBook[] {
  const blocks = section
    .split(/\n{2,}/)
    .map(cleanText)
    .filter(Boolean);
  const books: PopularRelationshipBook[] = [];

  blocks.forEach((block) => {
    const lines = block.split("\n").map(cleanText).filter(Boolean);
    const heading = lines[0] ?? "";
    const parsedBook = parseBookHeading(heading);

    if (parsedBook) {
      const description = [parsedBook.description, lines.slice(1).join(" ")].filter(Boolean).join(" ").trim();
      books.push({
        id: slugify(parsedBook.title) || `book-${books.length + 1}`,
        title: parsedBook.title,
        author: parsedBook.author,
        relevance: description || "",
      });
      return;
    }

    const latestBook = books[books.length - 1];
    if (latestBook) {
      latestBook.relevance = [latestBook.relevance, block].filter(Boolean).join(" ");
    }
  });

  return books;
}

function parseBookHeading(heading: string) {
  const quoted = heading.match(/^"([^"]+)"\s+by\s+(.+)$/i);
  const byMatch = quoted ? null : heading.match(/^"?(.+?)"?\s+by\s+(.+)$/i);
  const match = quoted ?? byMatch;

  if (!match) {
    return null;
  }

  const authorParts = splitAuthorAndDescription(match[2]);

  return {
    title: cleanBookTitle(match[1]),
    author: cleanAuthor(authorParts.author),
    description: authorParts.description,
  };
}

function splitAuthorAndDescription(value: string) {
  const separatorMatch = value.match(/^(.+?)(?:\s+-\s+|:\s+)(.+)$/);
  if (separatorMatch) {
    return {
      author: separatorMatch[1],
      description: separatorMatch[2],
    };
  }

  const sentenceStart = value.match(/^(.+?)\s+(This book|This collection|Although not|Focusing on|Explores|Offers|Focuses|Complementary to|Another work|Ruiz uses|Brown's|Covey's|Hochschild's|Weigel's|Perel's|Gottman's|Brizendine explores|Fromm's|hooks discusses|Gray's|By categorizing|Coontz examines)/);
  if (sentenceStart) {
    return {
      author: sentenceStart[1],
      description: value.slice(sentenceStart[1].length).trim(),
    };
  }

  return {
    author: value,
    description: "",
  };
}

function cleanBookTitle(title: string) {
  return cleanText(title).replace(/^"|"$/g, "");
}

function cleanAuthor(author?: string) {
  return author?.replace(/\s+\.$/, "").replace(/"$/, "").trim() || undefined;
}

export function createHorizonFromContentSeed(seed: HorizonContentSeed): Horizon {
  const sourceMarkdown = cleanText(seed.sourceMarkdown);
  const summary = getSection(sourceMarkdown, "Summary") || getLeadSummary(sourceMarkdown);
  const commonFactors = getSection(sourceMarkdown, "Common Factors");
  const everydayExamples = getSection(sourceMarkdown, "Everyday Examples");
  const keyQuestions = getSection(sourceMarkdown, "Key Questions");
  const keyPractices = getSection(sourceMarkdown, "Key Practices");
  const commonChallenges = getSection(sourceMarkdown, "Common Challenges");
  const toolsAndResources = getSection(sourceMarkdown, "Tools and Resources");
  const caseStudies = getSection(sourceMarkdown, "Case Studies or Scenarios");
  const impactOfNeglect = getSection(sourceMarkdown, "Impact of Neglect");
  const measurementIndicators = getSection(sourceMarkdown, "Measurement Indicators");
  const shapesOtherHorizons = getSection(sourceMarkdown, "How This Horizon Shapes Others");
  const shapedByOtherHorizons = getSection(sourceMarkdown, "How Other Horizons Shape This Horizon");
  const popularRelationshipBooks = getSection(sourceMarkdown, "Popular Relationship Books");
  const primary = colorFallbacks[seed.colorToken] ?? "teal";

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    shortName: seed.shortName,
    quadrant: seed.quadrant,
    view: seed.view,
    perspective: seed.perspective,
    subtitle: seed.subtitle,
    essence: seed.essence,
    summary,
    colorTokens: {
      primary,
      accent: accentTokens[seed.colorToken] ?? "gold",
    },
    colorToken: seed.colorToken,
    iconName: iconNames[seed.id] ?? "Eye",
    keyFactors: parseFactors(commonFactors),
    everydayExamples: splitItems(everydayExamples),
    keyQuestions: parseQuestions(keyQuestions),
    signsOfHealth: splitItems(getSection(sourceMarkdown, "Key Practices")).slice(0, 3),
    signsOfNeglect: splitItems(impactOfNeglect).slice(0, 5),
    keyPractices: parsePractices(keyPractices, seed.slug),
    commonChallenges: splitItems(commonChallenges),
    toolsAndResources: parseResources(toolsAndResources),
    caseStudies: parseCaseStudies(caseStudies),
    impactOfNeglect: splitItems(impactOfNeglect),
    measurementIndicators: splitItems(measurementIndicators),
    shapesOtherHorizons: parseInfluences(shapesOtherHorizons),
    shapedByOtherHorizons: parseInfluences(shapedByOtherHorizons),
    popularRelationshipBooks: parseBooks(popularRelationshipBooks),
    sourceMarkdown,
  };
}
