/**
 * Local ESLint plugin for Resume Analyzer brand-colour conventions.
 *
 * Detects prohibited mint text utilities and arbitrary colour utilities in
 * static JSX className string/template literals. It is a guardrail, not a
 * rendered contrast calculator; see docs/frontend/design-system/accessibility.
 */

const MINT_TEXT_UTILITY = /^(?:[\w-]+:)*(?:text|placeholder|decoration)-brand-accent$/i;
const RAW_ARBITRARY_COLOR_UTILITY = /^(?:[\w-]+:)*(?:!?)(?:bg|text|border|ring|outline|fill|stroke|decoration|placeholder)-\[(?:#|rgb\(|rgba\(|hsl\(|hsla\(|oklch\()/i;

function getStaticClassText(node) {
  if (node.type === "Literal" && typeof node.value === "string") {
    return [node.value];
  }

  if (node.type === "JSXExpressionContainer") {
    const expression = node.expression;

    if (expression.type === "Literal" && typeof expression.value === "string") {
      return [expression.value];
    }

    if (expression.type === "TemplateLiteral") {
      // Expressions are intentionally not evaluated. Static template segments
      // are still inspected for prohibited or raw colour utilities.
      return expression.quasis.map((quasi) => quasi.value.cooked ?? quasi.value.raw);
    }
  }

  return [];
}

const noUnsafeBrandColors = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow prohibited mint text and raw colour utilities in JSX className values.",
    },
    schema: [],
    messages: {
      mintText:
        "Mint (#0FFCBE) must not be used as text. Use text-text-primary, text-text-secondary, or text-text-link.",
      rawColor:
        "Raw colour utilities are prohibited. Use an approved semantic colour token instead.",
    },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name?.type !== "JSXIdentifier" || node.name.name !== "className" || !node.value) {
          return;
        }

        const classTextSegments = getStaticClassText(node.value);

        for (const segment of classTextSegments) {
          for (const className of segment.split(/\s+/).filter(Boolean)) {
            if (MINT_TEXT_UTILITY.test(className)) {
              context.report({ node, messageId: "mintText" });
            } else if (RAW_ARBITRARY_COLOR_UTILITY.test(className)) {
              context.report({ node, messageId: "rawColor" });
            }
          }
        }
      },
    };
  },
};

const plugin = {
  rules: {
    "no-unsafe-brand-colors": noUnsafeBrandColors,
  },
};

export { noUnsafeBrandColors };
export default plugin;
