/**
 * Calculatrice « collège » : analyse sûre d'une expression (sans eval).
 * Gère + − × ÷, parenthèses, puissance ^, √, x², %, π, sin/cos/tan (en degrés), Ans,
 * la multiplication implicite (2π, 3(4+1)) et la virgule décimale française.
 */

type Tok = { t: "num"; v: number } | { t: "op"; v: string } | { t: "fn"; v: string } | { t: "(" } | { t: ")" };

const FNS = ["sin", "cos", "tan", "√", "sqrt", "ln", "log"];

function tokenize(src: string, ans: number): Tok[] {
  const s = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/,/g, ".").replace(/\s+/g, "");
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      if (s[j] === "E" || s[j] === "e") {
        let k = j + 1;
        if (s[k] === "-" || s[k] === "+") k++;
        if (/[0-9]/.test(s[k] ?? "")) {
          j = k;
          while (j < s.length && /[0-9]/.test(s[j])) j++;
        }
      }
      const v = Number(s.slice(i, j));
      if (Number.isNaN(v)) throw new Error("Nombre invalide");
      out.push({ t: "num", v });
      i = j;
      continue;
    }
    if (c === "π") {
      out.push({ t: "num", v: Math.PI });
      i++;
      continue;
    }
    if (s.startsWith("pi", i)) {
      out.push({ t: "num", v: Math.PI });
      i += 2;
      continue;
    }
    if (s.startsWith("Ans", i)) {
      out.push({ t: "num", v: ans });
      i += 3;
      continue;
    }
    const fn = FNS.find((f) => s.startsWith(f, i));
    if (fn) {
      out.push({ t: "fn", v: fn === "sqrt" ? "√" : fn });
      i += fn.length;
      continue;
    }
    if (c === "²") {
      out.push({ t: "op", v: "^" }, { t: "num", v: 2 });
      i++;
      continue;
    }
    if ("+-*/^%".includes(c)) {
      out.push({ t: "op", v: c });
      i++;
      continue;
    }
    if (c === "(") {
      out.push({ t: "(" });
      i++;
      continue;
    }
    if (c === ")") {
      out.push({ t: ")" });
      i++;
      continue;
    }
    throw new Error(`Caractère inconnu : ${c}`);
  }
  // Multiplication implicite : 2π, 3(…), )(, 2√9, )2
  const res: Tok[] = [];
  out.forEach((tk, k) => {
    const prev = out[k - 1];
    const prevEndsValue = prev && (prev.t === "num" || prev.t === ")" || (prev.t === "op" && prev.v === "%"));
    const startsValue = tk.t === "num" || tk.t === "(" || tk.t === "fn";
    if (prevEndsValue && startsValue) res.push({ t: "op", v: "*" });
    res.push(tk);
  });
  return res;
}

/** Analyse récursive descendante. */
function parse(tokens: Tok[]): number {
  let p = 0;
  const peek = () => tokens[p];
  const isOp = (v: string) => {
    const tk = peek();
    return tk && tk.t === "op" && tk.v === v;
  };

  const expr = (): number => {
    let v = term();
    while (isOp("+") || isOp("-")) {
      const op = (tokens[p++] as { v: string }).v;
      const r = term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  };
  const term = (): number => {
    let v = unary();
    while (isOp("*") || isOp("/")) {
      const op = (tokens[p++] as { v: string }).v;
      const r = unary();
      if (op === "/" && r === 0) throw new Error("Division par zéro");
      v = op === "*" ? v * r : v / r;
    }
    return v;
  };
  const unary = (): number => {
    if (isOp("-")) {
      p++;
      return -unary();
    }
    if (isOp("+")) {
      p++;
      return unary();
    }
    return power();
  };
  const power = (): number => {
    const base = postfix();
    if (isOp("^")) {
      p++;
      const e = unary(); // associativité à droite
      return Math.pow(base, e);
    }
    return base;
  };
  const postfix = (): number => {
    let v = primary();
    while (isOp("%")) {
      p++;
      v = v / 100;
    }
    return v;
  };
  const primary = (): number => {
    const tk = tokens[p++];
    if (!tk) throw new Error("Expression incomplète");
    if (tk.t === "num") return tk.v;
    if (tk.t === "(") {
      const v = expr();
      if (peek()?.t === ")") p++;
      return v; // parenthèse fermante facultative en fin d'expression
    }
    if (tk.t === "fn") {
      const arg = tk.v === "√" ? unary() : power();
      const rad = (arg * Math.PI) / 180;
      switch (tk.v) {
        case "√":
          if (arg < 0) throw new Error("Racine d'un nombre négatif");
          return Math.sqrt(arg);
        case "sin":
          return Math.sin(rad);
        case "cos":
          return Math.cos(rad);
        case "tan":
          if (Math.abs(Math.cos(rad)) < 1e-12) throw new Error("tan non définie");
          return Math.tan(rad);
        case "ln":
          return Math.log(arg);
        case "log":
          return Math.log10(arg);
      }
    }
    throw new Error("Erreur de syntaxe");
  };

  const v = expr();
  if (p < tokens.length) throw new Error("Erreur de syntaxe");
  return v;
}

export function evaluate(src: string, ans = 0): number {
  if (!src.trim()) return 0;
  const v = parse(tokenize(src, ans));
  if (!Number.isFinite(v)) throw new Error("Résultat infini");
  return v;
}

/** Affichage à la française : virgule, 10 chiffres significatifs max, arrondi des erreurs flottantes. */
export function formatNumber(v: number): string {
  if (Math.abs(v) < 1e-12) return "0";
  const r = Number(v.toPrecision(12));
  const str = Math.abs(r) >= 1e12 || Math.abs(r) < 1e-6 ? r.toExponential(6).replace(/\.?0+e/, "e") : String(r);
  return str.replace(".", ",");
}
