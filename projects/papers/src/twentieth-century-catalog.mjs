// Bibliography and original Math Expo guides; external access is not a reuse licence.
// Guides never count as primary-text coverage. Checked 18 December 2026.
export const twentiethWorks = [
  {
    "id": "lorenz-1963",
    "authors": [
      "lorenz"
    ],
    "year": 1963,
    "title": "Deterministic nonperiodic flow",
    "originalTitle": "Deterministic nonperiodic flow",
    "language": "English",
    "publication": "Journal of the Atmospheric Sciences 20, no. 2 (1963), pp. 130–141.",
    "doi": "10.1175/1520-0469(1963)020<0130:DNF>2.0.CO;2",
    "summary": "A three-equation convection model exhibiting bounded, irregular motion and strong dependence on initial conditions. The starting point for the Lorenz attractor.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1175/1520-0469(1963)020<0130:DNF>2.0.CO;2"
      },
      {
        "label": "Original English · university-hosted scan",
        "url": "https://www.math.ucdavis.edu/~hunter/m207/lorenz.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "dynamical systems",
      "body": "<p>Lorenz reduces a convection model to three coupled differential equations:\n\\[\\dot x=\\sigma(y-x),\\qquad \\dot y=rx-y-xz,\\qquad \\dot z=xy-bz.\\]\nThe variables and parameters arise from a severe truncation of the fluid equations. Their interpretation belongs to that model; the paper does not prove that every convecting fluid follows this system.</p><p>The striking evidence is numerical: nearby initial states can lead to very different long-term trajectories, even though the equations are deterministic. A future reading should distinguish this evidence and the paper’s structural arguments from the much later rigorous verification of a Lorenz attractor. In particular, a plotted orbit alone is not a proof of chaotic dynamics.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "sharkovsky-1964",
    "authors": [
      "sharkovsky"
    ],
    "year": 1964,
    "title": "Coexistence of cycles of a continuous map of the line into itself",
    "originalTitle": "Сосуществование циклов непрерывного преобразования прямой в себя",
    "language": "Russian",
    "publication": "Ukrainskii Matematicheskii Zhurnal 16, no. 1 (1964), pp. 61–71.",
    "summary": "The ordering of periods forced by a continuous map of the real line, preceding the later period-three formulation of chaos.",
    "links": [
      {
        "label": "Original publication and translation history · author’s bibliography",
        "url": "https://www.imath.kiev.ua/~asharkov/publications.html"
      },
      {
        "label": "Ordering and 1995 English translation reference · Scholarpedia",
        "url": "https://www.scholarpedia.org/article/Sharkovsky_ordering"
      },
      {
        "label": "Original first page reproduced · author’s lecture slides",
        "url": "https://imath.kyiv.ua/~asharkov/talks/ordering_combinatorial_dynamics.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "dynamical systems",
      "body": "<p>The objects are continuous maps of the real line into itself and their periodic orbits. “Period” means least period: a fixed point also satisfies an equation for a higher iterate, but does not thereby become an orbit of that higher least period.</p><p>The paper orders the positive integers so that the existence of a cycle of one period forces cycles of all later periods in that ordering. This explains why a cycle of period three forces every positive integer period. It is a statement about existence of periodic orbits, not a claim that every orbit is irregular. [[work:li-yorke-1975|The later paper by Li and Yorke]] adds a different, scrambled-set formulation; the two conclusions should be read separately.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "smale-1967",
    "authors": [
      "smale"
    ],
    "year": 1967,
    "title": "Differentiable dynamical systems",
    "originalTitle": "Differentiable dynamical systems",
    "language": "English",
    "publication": "Bulletin of the American Mathematical Society 73, no. 6 (1967), pp. 747–817.",
    "doi": "10.1090/S0002-9904-1967-11798-1",
    "summary": "A foundational account of hyperbolicity, stable and unstable manifolds, structural stability, and the global organization of smooth dynamics.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1090/S0002-9904-1967-11798-1"
      },
      {
        "label": "Commentary by Zworski · independent later perspective",
        "url": "https://math.berkeley.edu/~zworski/smale_comm.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "dynamical systems",
      "body": "<p>The setting is smooth dynamics on manifolds: iterating a diffeomorphism or following a vector field. Hyperbolicity supplies contracting and expanding directions, making complicated orbit patterns accessible to geometric arguments. The horseshoe gives a concrete model of this organization.</p><p>This is a broad research synthesis containing theorems, examples, conjectures, and open questions. A full reading must preserve those distinctions rather than rewriting the whole programme as established theory. Structural stability also concerns perturbations in a specified topology; it is not merely a picture that appears unchanged at a plotting resolution. The source below includes a later, independently authored perspective by Zworski, linked rather than republished.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "li-yorke-1975",
    "authors": [
      "li-tien-yien",
      "yorke"
    ],
    "year": 1975,
    "title": "Period three implies chaos",
    "originalTitle": "Period three implies chaos",
    "language": "English",
    "publication": "The American Mathematical Monthly 82, no. 10 (1975), pp. 985–992.",
    "doi": "10.2307/2318254",
    "summary": "A period-three orbit of a continuous interval map forces all periods and an uncountable scrambled set, with an elementary interval argument.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/2318254"
      },
      {
        "label": "Original English · university-hosted scan",
        "url": "https://pub.math.leidenuniv.nl/~finkelnbergh/seminarium/periode_3_impliceert_chaos.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "dynamical systems",
      "body": "<p>Let \\(f:J\\to J\\) be a continuous map of a real interval. A cycle of least period three forces cycles of every positive integer period. The proof uses the intermediate value theorem to follow intervals covered by successive images, rather than differentiability or an explicit formula for the map.</p><p>The paper also establishes an uncountable scrambled set: distinct selected orbits repeatedly approach each other and separate, in the precise limiting senses stated there. This does not say that every initial point is chaotic, nor is it identical to every later definition of chaos. [[work:sharkovsky-1964|Sharkovsky’s earlier period-ordering theorem]] is the appropriate historical comparison for the all-periods conclusion.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "may-1976",
    "authors": [
      "may"
    ],
    "year": 1976,
    "title": "Simple mathematical models with very complicated dynamics",
    "originalTitle": "Simple mathematical models with very complicated dynamics",
    "language": "English",
    "publication": "Nature 261 (1976), pp. 459–467.",
    "doi": "10.1038/261459a0",
    "summary": "An influential exposition of how elementary population recurrences, including the logistic map, pass from stable equilibria to complicated dynamics.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1038/261459a0"
      },
      {
        "label": "Original English · hosted HTML edition",
        "url": "https://ned.ipac.caltech.edu/level5/Sept01/May/May_contents.html"
      }
    ],
    "editorialGuide": {
      "subject": "dynamical systems",
      "body": "<p>A basic example is the normalized logistic recurrence\n\\[x_{n+1}=r x_n(1-x_n),\\qquad x_n\\in[0,1],\\qquad 0\\le r\\le4.\\]\nThe parameter restriction keeps the interval invariant. The question is what successive generations do: approach an equilibrium, settle into a periodic cycle, or display more complicated behavior.</p><p>[[person:may@may-1976|May]] makes these possibilities vivid for a wide scientific audience. This is the natural logistic-map reading for the collection, but it should not be presented as the invention of the recurrence. Numerical orbit and bifurcation diagrams should identify the parameter, initial value, transient discarded, and plotting resolution; a dense-looking picture by itself does not establish a theorem about all orbits.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "feigenbaum-1978",
    "authors": [
      "feigenbaum"
    ],
    "year": 1978,
    "title": "Quantitative universality for a class of nonlinear transformations",
    "originalTitle": "Quantitative universality for a class of nonlinear transformations",
    "language": "English",
    "publication": "Journal of Statistical Physics 19, no. 1 (1978), pp. 25–52.",
    "doi": "10.1007/BF01020332",
    "summary": "Renormalization and numerical scaling laws for period doubling in a specified class of nonlinear interval transformations.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1007/BF01020332"
      }
    ],
    "editorialGuide": {
      "subject": "dynamical systems",
      "body": "<p>Several families of one-dimensional maps display successive period doublings whose parameter spacings shrink at a strikingly similar rate. The paper seeks an explanation through a rescaling operation on transformations and its fixed-point behavior.</p><p>The class of maps matters: the local shape near the maximum is part of the universality claim, rather than an inessential detail. The paper describes its treatment as heuristic. Our reading must therefore keep its numerical evidence and scaling arguments distinct from later existence, uniqueness, and computer-assisted proofs. [[work:may-1976|May’s population-model article]], explicitly cited in the original, gives an accessible source of the phenomena that motivate the argument.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "chow-1949",
    "authors": [
      "chow"
    ],
    "year": 1949,
    "title": "On compact complex analytic varieties",
    "originalTitle": "On compact complex analytic varieties",
    "language": "English",
    "publication": "American Journal of Mathematics 71, no. 4 (1949), pp. 893–914.",
    "doi": "10.2307/2372375",
    "summary": "The theorem that a closed complex analytic subset of complex projective space is algebraic: a decisive bridge between analytic and algebraic geometry.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/2372375"
      }
    ],
    "editorialGuide": {
      "subject": "algebraic geometry",
      "body": "<p>The central setting is a closed complex analytic subset \\(X\\subset\\mathbb P^n(\\mathbb C)\\). Its local analytic description turns out to come from homogeneous polynomial equations. Projective space is a hypothesis with real force, not simply convenient notation for a compact space.</p><p>A compact complex manifold need not be projective or algebraic, so dropping the projective embedding changes the statement. A rigorous reading should separate analytic subsets, their possible singularities, and the equations defining the resulting algebraic set. [[work:serre-1956|GAGA]] later develops a broader comparison of coherent sheaves and cohomology in a projective setting; that later framework should appear in commentary rather than be substituted for this paper’s argument.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "serre-1955",
    "authors": [
      "serre"
    ],
    "year": 1955,
    "title": "Coherent algebraic sheaves",
    "originalTitle": "Faisceaux algébriques cohérents",
    "language": "French",
    "publication": "Annals of Mathematics, Second Series 61, no. 2 (1955), pp. 197–278.",
    "doi": "10.2307/1969915",
    "summary": "FAC: coherent sheaves and their cohomology on algebraic varieties, including the affine and projective results that reshaped algebraic geometry.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/1969915"
      },
      {
        "label": "Original French · author’s institutional archive",
        "url": "https://www.college-de-france.fr/media/jean-pierre-serre/UPL5435398796951750634_Serre_FAC.pdf"
      },
      {
        "label": "Bibliographic cross-check · Stacks Project",
        "url": "https://stacks.math.columbia.edu/bibliography/FAC"
      },
      {
        "label": "English translation · Milne’s Documents",
        "url": "https://www.jmilne.org/math/Documents/fac.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "algebraic geometry",
      "body": "<p>FAC organizes algebraic geometry around sheaves of modules that locally admit finite presentations, with compatibility conditions encoded by coherence. Cohomology then measures global obstructions that are invisible in an individual coordinate neighborhood.</p><p>The affine and projective cases play different roles: affine acyclicity and projective finiteness and vanishing results turn geometric questions into manageable algebra. The original setting is the theory of algebraic varieties available in this paper. A faithful reading should state that setting before giving optional scheme-theoretic reformulations, and should not silently replace it by arbitrary schemes or derived categories. The next comparison in the collection is [[work:serre-1956|GAGA]], which asks what changes when the same projective geometry is viewed analytically.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "serre-1956",
    "authors": [
      "serre"
    ],
    "year": 1956,
    "title": "Algebraic geometry and analytic geometry",
    "originalTitle": "Géométrie algébrique et géométrie analytique",
    "language": "French",
    "publication": "Annales de l’Institut Fourier 6 (1956), pp. 1–42.",
    "doi": "10.5802/aif.59",
    "summary": "GAGA: comparison of algebraic and analytic coherent sheaves and their cohomology on complex projective varieties.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.5802/aif.59"
      },
      {
        "label": "Original French and bibliography · Numdam",
        "url": "https://numdam.org/articles/10.5802/aif.59/"
      }
    ],
    "editorialGuide": {
      "subject": "algebraic geometry",
      "body": "<p>A complex algebraic variety also has an analytic interpretation. On a projective variety, the paper compares the coherent sheaves in these two settings and their cohomology, showing that substantial analytic information can be recovered algebraically.</p><p>The point is stronger than a numerical coincidence of dimensions: maps and sheaves themselves participate in the comparison. Projectivity is essential to the stated results; unrestricted analytic geometry contains objects that do not arise algebraically. A future reading should keep the comparison functors and hypotheses explicit, with [[work:serre-1955|FAC]] as background and [[work:chow-1949|Chow’s theorem]] as a related earlier algebraization result. Later generalizations should be labeled as such.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "grothendieck-1957-1",
    "authors": [
      "grothendieck"
    ],
    "year": 1957,
    "title": "Some aspects of homological algebra. I",
    "originalTitle": "Sur quelques points d’algèbre homologique, I",
    "language": "French",
    "publication": "Tohoku Mathematical Journal, Second Series 9, no. 2 (1957), pp. 119–183.",
    "doi": "10.2748/tmj/1178244839",
    "summary": "The first part of the Tôhoku memoir: abelian categories, derived functors, spectral sequences, and the foundations of sheaf cohomology.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2748/tmj/1178244839"
      },
      {
        "label": "English translation · Marcia L. Barr and Michael Barr",
        "url": "https://www.math.mcgill.ca/barr/papers/gk.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "algebraic geometry",
      "body": "<p>The memoir asks which features of homological algebra depend on modules and which can be formulated in an abelian category. Exactness, injective objects, and derived functors become tools that can be transported to sheaves.</p><p>The existence of enough injectives is a theorem under specified axioms, not an automatic property of every abelian category. Reading those axioms carefully is essential: a notation such as a right derived functor carries construction and existence requirements. This first installment supplies the categorical and cohomological foundations. [[work:grothendieck-1957-2|The second installment]] continues to local and global Ext and their applications. The linked Barr translation covers the combined memoir; it is an external translation, not text contributed to our reading.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    },
    "chronologyOrder": 1
  },
  {
    "id": "grothendieck-1957-2",
    "authors": [
      "grothendieck"
    ],
    "year": 1957,
    "title": "Some aspects of homological algebra. II",
    "originalTitle": "Sur quelques points d’algèbre homologique, II",
    "language": "French",
    "publication": "Tohoku Mathematical Journal, Second Series 9, no. 3 (1957), pp. 185–221.",
    "doi": "10.2748/tmj/1178244774",
    "summary": "The second part of the Tôhoku memoir: Ext for sheaves of modules, local-to-global constructions, and applications of the general machinery.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2748/tmj/1178244774"
      },
      {
        "label": "English translation of the combined memoir · Barr and Barr",
        "url": "https://www.math.mcgill.ca/barr/papers/gk.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "algebraic geometry",
      "body": "<p>This installment continues the framework of [[work:grothendieck-1957-1|Part I]] with sheaves of modules and Ext. A local extension object and a global extension group are different constructions; the machinery explains how they are related rather than identifying them outright.</p><p>The resulting spectral sequences organize several stages of cohomological information. Their hypotheses, indexing, and convergence are part of the mathematical statement, not bookkeeping to omit from a modern rendering. Applications should be read in the categories and ringed-space settings actually specified in the memoir. Later derived-category notation can be offered as a separate translation aid, without attributing that later formalism to the original.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    },
    "chronologyOrder": 2
  },
  {
    "id": "hironaka-1964-1",
    "authors": [
      "hironaka"
    ],
    "year": 1964,
    "title": "Resolution of singularities of an algebraic variety over a field of characteristic zero. I",
    "originalTitle": "Resolution of singularities of an algebraic variety over a field of characteristic zero. I",
    "language": "English",
    "publication": "Annals of Mathematics, Second Series 79, no. 1 (1964), pp. 109–203.",
    "doi": "10.2307/1970486",
    "summary": "The first part of the resolution memoir: the characteristic-zero setting, preparatory reductions, and the framework for resolving algebraic singularities.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/1970486"
      }
    ],
    "editorialGuide": {
      "subject": "algebraic geometry",
      "body": "<p>Resolution replaces a singular algebraic variety by a nonsingular one through a controlled birational construction. The geometry of the exceptional locus and the permitted centers of modification matters; the claim is more precise than the assertion that a singular picture can be smoothed.</p><p>The field has characteristic zero. This restriction must remain visible throughout the reading, and the paper should not be presented as a resolution theorem in arbitrary characteristic. The proof occupies a two-part memoir: [[work:hironaka-1964-2|Part II]] is a continuation, not an independent second theorem with a separate scope. Later constructive and functorial versions belong in clearly marked subsequent developments.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    },
    "chronologyOrder": 1
  },
  {
    "id": "hironaka-1964-2",
    "authors": [
      "hironaka"
    ],
    "year": 1964,
    "title": "Resolution of singularities of an algebraic variety over a field of characteristic zero. II",
    "originalTitle": "Resolution of singularities of an algebraic variety over a field of characteristic zero. II",
    "language": "English",
    "publication": "Annals of Mathematics, Second Series 79, no. 2 (1964), pp. 205–326.",
    "doi": "10.2307/1970547",
    "summary": "The continuation of the characteristic-zero resolution proof. Recorded separately so its source extent and eventual reading coverage remain explicit.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/1970547"
      }
    ],
    "editorialGuide": {
      "subject": "algebraic geometry",
      "body": "<p>This is the continuation of [[work:hironaka-1964-1|Part I]], with its notation, reductions, and characteristic-zero hypotheses still in force. A full edition must connect each inductive invariant and permissible modification to the stage of the proof where it is used.</p><p>Termination is a mathematical obligation: repeatedly blowing up singular loci is not by itself a proof that singularities disappear. Commentary should explain how the actual argument controls progress, and distinguish local constructions from their compatibility across the variety. It should not silently replace the original proof with a later algorithm, or suggest that the positive-characteristic problem was settled by this memoir.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    },
    "chronologyOrder": 2
  },
  {
    "id": "siegel-1929",
    "authors": [
      "siegel"
    ],
    "year": 1929,
    "title": "On some applications of Diophantine approximations",
    "originalTitle": "Über einige Anwendungen diophantischer Approximationen",
    "language": "German",
    "publication": "Abhandlungen der Preußischen Akademie der Wissenschaften, Physikalisch-mathematische Klasse no. 1 (1929).",
    "summary": "A foundational memoir connecting Diophantine approximation with finiteness of integral points on algebraic curves.",
    "links": [
      {
        "label": "Original edition · research-library catalogue",
        "url": "https://ci.nii.ac.jp/ncid/BA41355995"
      },
      {
        "label": "English translation and commentary · 2014 publisher record",
        "url": "https://link.springer.com/book/10.1007/978-88-7642-520-2"
      }
    ],
    "editorialGuide": {
      "subject": "number theory",
      "body": "<p>Integer solutions to an algebraic equation are constrained by more than the existence of rational solutions. This memoir connects approximation estimates with the geometry of curves, leading to fundamental finiteness results for integral points.</p><p>A faithful edition must retain the precise geometric and arithmetic hypotheses and distinguish a finiteness theorem from an effective procedure that lists every solution. Later formulations using arbitrary sets of allowed denominators should not be inserted without attribution. The linked 2014 English edition includes a translation and a commentary by Fuchs and Zannier. Our eventual translation should be made from the German original, with that modern edition treated as an independently credited source.</p>",
      "rights": "The 1929 original is in the public domain in the United States. The 2014 English translation is a separate copyrighted edition; its full text is not reproduced here. This page is our own guide, with no primary text yet.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "siegel-1935",
    "authors": [
      "siegel"
    ],
    "year": 1935,
    "title": "On the analytic theory of quadratic forms",
    "originalTitle": "Über die analytische Theorie der quadratischen Formen",
    "language": "German",
    "publication": "Annals of Mathematics, Second Series 36, no. 3 (1935), pp. 527–606.",
    "doi": "10.2307/1968644",
    "summary": "The first memoir in Siegel’s analytic theory of quadratic forms, joining representation problems, arithmetic averages, and higher-degree modular forms.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/1968644"
      }
    ],
    "editorialGuide": {
      "subject": "number theory",
      "body": "<p>A quadratic form has arithmetic invariants as well as a real geometric shape. The paper develops analytic tools for studying such forms and their representation numbers, with theta-type series and averages over arithmetically related forms playing central roles.</p><p>Normalization is essential: equivalence of forms, weights from automorphisms, and the definitions of local factors determine the exact identity. An average over a genus does not automatically determine the behavior of each individual form. The future reading should state the paper’s hypotheses and conventions before comparing its results with modern mass-formula terminology. This is the first memoir of a series; results from subsequent installments should receive their own attribution.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "siegel-1945",
    "authors": [
      "siegel"
    ],
    "year": 1945,
    "title": "A mean value theorem in geometry of numbers",
    "originalTitle": "A mean value theorem in geometry of numbers",
    "language": "English",
    "publication": "Annals of Mathematics, Second Series 46, no. 2 (1945), pp. 340–347.",
    "doi": "10.2307/1969027",
    "summary": "The mean number of nonzero points of a determinant-one lattice in a test region, averaged over the space of lattices.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/1969027"
      }
    ],
    "editorialGuide": {
      "subject": "number theory",
      "body": "<p>The average of a lattice-point sum is an ordinary Euclidean integral. With \\(X_n\\) the space of determinant-one lattices and invariant probability measure \\(\\mu\\), the familiar form is\n\\[\\int_{X_n}\\sum_{v\\in\\Lambda\\setminus\\{0\\}}f(v)\\,d\\mu(\\Lambda)=\\int_{\\mathbb R^n}f(x)\\,dx.\\]\nThe zero vector is excluded; including it would add a different contribution.</p><p>The original treatment takes \\(n>1\\) and suitable bounded, Riemann-integrable test functions of bounded support. A reading should establish the measure normalization and integrability in that setting before mentioning later measurable extensions. This is an average over lattices, not a uniform estimate saying that every individual lattice has the expected number of points.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "deligne-1974",
    "authors": [
      "deligne"
    ],
    "year": 1974,
    "title": "The Weil conjecture. I",
    "originalTitle": "La conjecture de Weil : I",
    "language": "French",
    "publication": "Publications Mathématiques de l’IHÉS 43 (1974), pp. 273–307.",
    "doi": "10.1007/BF02684373",
    "summary": "The proof of the finite-field Riemann hypothesis for smooth projective varieties, completing a central part of the Weil conjectures.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1007/BF02684373"
      },
      {
        "label": "Original French and checked bibliography · Numdam",
        "url": "https://numdam.org/articles/10.1007/BF02684373/"
      },
      {
        "label": "English translation · Milne’s Documents",
        "url": "https://www.jmilne.org/math/Documents/DeligneWeilI.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "number theory",
      "body": "<p>For a smooth projective variety over a finite field with \\(q\\) elements, point counts over finite extensions are encoded by Frobenius acting on cohomology. The decisive size statement is that eigenvalues in degree \\(i\\) have complex absolute value \\(q^{i/2}\\).</p><p>This is the finite-field Riemann hypothesis, not a proof of the conjecture about the classical zeta function of the integers. Smoothness, projectivity, the degree of cohomology, and the interpretation of absolute value all belong in the statement. The original explicitly cites [[work:weil-1949|Weil’s 1949 paper]]. [[work:deligne-1980|The second memoir]] develops a much wider theory of weights; that later reach should not be read back into the scope of this first proof.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "deligne-1980",
    "authors": [
      "deligne"
    ],
    "year": 1980,
    "title": "The Weil conjecture. II",
    "originalTitle": "La conjecture de Weil : II",
    "language": "French",
    "publication": "Publications Mathématiques de l’IHÉS 52 (1980), pp. 137–252.",
    "doi": "10.1007/BF02684780",
    "summary": "Weights for étale cohomology with coefficients, extending the finite-field theory beyond the smooth projective constant-coefficient case.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1007/BF02684780"
      },
      {
        "label": "Original French · Numdam archive",
        "url": "https://archive.numdam.org/articles/10.1007/BF02684780/"
      }
    ],
    "editorialGuide": {
      "subject": "number theory",
      "body": "<p>The coefficient object now carries arithmetic information of its own. The theory of weights tracks the size of Frobenius eigenvalues for such coefficients and how that information behaves under cohomological operations.</p><p>A precise reading must introduce the relevant sheaves, purity and mixedness, and the hypotheses of each estimate before stating consequences for sums or point counts. It should not replace every assertion by an informal rule that “cohomology shifts weights.” [[work:deligne-1974|The first memoir]] gives the earlier smooth projective milestone. Later perverse-sheaf formalism is useful background for modern readers, but should be identified as later language rather than treated as the original exposition of this paper.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "deligne-1989",
    "authors": [
      "deligne"
    ],
    "year": 1989,
    "title": "The fundamental group of the projective line minus three points",
    "originalTitle": "Le groupe fondamental de la droite projective moins trois points",
    "language": "French",
    "publication": "Galois Groups over \\(\\mathbb Q\\), Mathematical Sciences Research Institute Publications 16 (1989), pp. 79–297.",
    "summary": "The punctured projective line as a meeting point for fundamental groups, arithmetic Galois actions, unipotent constructions, and mixed structures.",
    "links": [
      {
        "label": "Original French · author’s IAS publication record",
        "url": "https://publications.ias.edu/deligne/paper/407"
      },
      {
        "label": "Original text · author’s IAS scan",
        "url": "https://publications.ias.edu/sites/default/files/61_LeGroupeFondamentalDroite.pdf"
      },
      {
        "label": "English translation of §§5–6 only · Milne’s Documents",
        "url": "https://www.jmilne.org/math/Documents/Deligne1989.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "number theory",
      "body": "<p>The space is \\(\\mathbb P^1\\setminus\\{0,1,\\infty\\}\\), viewed through several related fundamental-group constructions. Its simple-looking punctures support rich arithmetic structure: changing realization or base point is part of the problem, not a cosmetic choice.</p><p>The memoir develops comparisons involving unipotent fundamental groups and mixed structures. Tangential base points are particularly important at the removed points, where an ordinary point of the open curve is unavailable. A full reading should construct each realization and comparison as it appears, rather than reducing the paper to the familiar fact that a twice-punctured affine complex line has a free topological fundamental group. The linked author’s scan is the primary source for the planned edition.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "milnor-1956",
    "authors": [
      "milnor"
    ],
    "year": 1956,
    "title": "On manifolds homeomorphic to the 7-sphere",
    "originalTitle": "On manifolds homeomorphic to the 7-sphere",
    "language": "English",
    "publication": "Annals of Mathematics, Second Series 64, no. 2 (1956), pp. 399–405.",
    "doi": "10.2307/1969983",
    "summary": "Exotic smooth spheres: manifolds with the topology of the seven-dimensional sphere but inequivalent differentiable structures.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/1969983"
      },
      {
        "label": "Original English · university-hosted scan",
        "url": "https://homepages.math.uic.edu/~kauffman/Milnor.pdf"
      },
      {
        "label": "Author’s publication list",
        "url": "https://math.stonybrook.edu/~jack/milnor-pub-2025.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "topology",
      "body": "<p>Two manifolds can be homeomorphic while failing to be diffeomorphic. The paper makes that distinction concrete through seven-dimensional examples constructed from sphere bundles and distinguished by smooth invariants.</p><p>A rigorous reading must separate the proof that a constructed manifold has the topology of a sphere from the obstruction to a standard smooth structure. A drawing can explain bundle gluing, but cannot by itself establish either conclusion in seven dimensions. The later [[work:kervaire-milnor-1963|group-theoretic study of homotopy spheres]] asks a broader classification question. It should be presented as a subsequent development, not as part of the claims proved in this short paper.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "milnor-1961",
    "authors": [
      "milnor"
    ],
    "year": 1961,
    "title": "Two complexes which are homeomorphic but combinatorially distinct",
    "originalTitle": "Two complexes which are homeomorphic but combinatorially distinct",
    "language": "English",
    "publication": "Annals of Mathematics, Second Series 74, no. 3 (1961), pp. 575–590.",
    "doi": "10.2307/1970299",
    "summary": "A counterexample to the Hauptvermutung for finite complexes, separating topological equivalence from combinatorial equivalence.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/1970299"
      },
      {
        "label": "Author’s publication list",
        "url": "https://math.stonybrook.edu/~jack/milnor-pub-2025.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "topology",
      "body": "<p>The Hauptvermutung asks whether a topological equivalence between triangulated objects can always be reflected by a suitable combinatorial equivalence after subdivision. This paper supplies finite complexes for which the answer is negative.</p><p>The word “complexes” is essential. These examples should not be advertised as a counterexample for closed manifolds, a different problem with its own later history. Homeomorphism, piecewise-linear equivalence, and diffeomorphism are distinct relations, and none should be used as a casual synonym for another. Commentary should explain the invariant obstructing the combinatorial equivalence in the actual examples before surveying later manifold results.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "kervaire-milnor-1963",
    "authors": [
      "kervaire",
      "milnor"
    ],
    "year": 1963,
    "title": "Groups of homotopy spheres. I",
    "originalTitle": "Groups of homotopy spheres. I",
    "language": "English",
    "publication": "Annals of Mathematics, Second Series 77, no. 3 (1963), pp. 504–537.",
    "doi": "10.2307/1970128",
    "summary": "Homotopy spheres organized by connected sum, linking smooth topology with stable homotopy theory and parallelizable manifolds.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.2307/1970128"
      },
      {
        "label": "Author’s publication list",
        "url": "https://math.stonybrook.edu/~jack/milnor-pub-2025.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "topology",
      "body": "<p>Connected sum gives a way to combine oriented homotopy spheres. The paper turns this geometric operation into a group-theoretic classification problem, relating it to parallelizable bounding manifolds and stable homotopy theory.</p><p>The original equivalence relation and dimension restrictions must be stated explicitly. In particular, passing between oriented h-cobordism classes and diffeomorphism classes requires hypotheses; a modern summary should not erase them or silently settle exceptional low-dimensional cases. [[work:milnor-1956|The earlier seven-sphere paper]] provides the first striking examples. This memoir’s broader organization explains why those examples belong to a systematic theory rather than a collection of isolated constructions.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "berger-1966",
    "authors": [
      "berger"
    ],
    "year": 1966,
    "title": "The undecidability of the domino problem",
    "originalTitle": "The undecidability of the domino problem",
    "language": "English",
    "publication": "Memoirs of the American Mathematical Society 66 (1966).",
    "doi": "10.1090/memo/0066",
    "summary": "No algorithm can decide, for every finite set of Wang tiles, whether it tiles the infinite plane. A foundation of aperiodic tiling theory.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1090/memo/0066"
      }
    ],
    "editorialGuide": {
      "subject": "tilings",
      "body": "<p>The input is a finite collection of square tiles with local edge-matching rules, placed on the infinite square grid with the specified orientation convention. The question is whether some tiling of the entire plane exists.</p><p>Undecidability means that no single algorithm correctly answers that existence question for every input tile set. It is not merely a claim that large finite puzzles are computationally expensive. The connection to aperiodicity must also be stated carefully: admitting a tiling and admitting a periodic tiling are different properties. [[work:robinson-1971|Robinson’s later construction]] makes hierarchical forcing especially visible and is a natural next reading.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "robinson-1971",
    "authors": [
      "robinson-raphael"
    ],
    "year": 1971,
    "title": "Undecidability and nonperiodicity for tilings of the plane",
    "originalTitle": "Undecidability and nonperiodicity for tilings of the plane",
    "language": "English",
    "publication": "Inventiones Mathematicae 12 (1971), pp. 177–209.",
    "doi": "10.1007/BF01418780",
    "summary": "Hierarchically forced planar tilings that simplify the route to nonperiodicity and the undecidability of the domino problem.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1007/BF01418780"
      }
    ],
    "editorialGuide": {
      "subject": "tilings",
      "body": "<p>Local matching rules can force structure at successively larger scales. In this construction, nested square patterns provide a geometric explanation of why a tiling cannot repeat by a nonzero translation.</p><p>Two proof obligations should remain separate: valid infinite tilings must exist, and every valid tiling must lack a translational period. The permitted rotations, reflections, and markings are part of the tile system, so tile counts without conventions can be misleading. The paper also addresses the decision problem begun by [[work:berger-1966|Berger]]. It is not simply a catalogue of attractive nonperiodic pictures; the hierarchy is a mechanism that enforces global behavior through local constraints.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    }
  },
  {
    "id": "de-bruijn-1981-1",
    "authors": [
      "de-bruijn"
    ],
    "year": 1981,
    "title": "Algebraic theory of Penrose’s non-periodic tilings of the plane. I",
    "originalTitle": "Algebraic theory of Penrose’s non-periodic tilings of the plane. I",
    "language": "English",
    "publication": "Indagationes Mathematicae 43, no. 1 (1981), pp. 39–52.",
    "doi": "10.1016/1385-7258(81)90016-0",
    "summary": "The pentagrid and an algebraic framework for Penrose rhombus tilings, making their nonperiodic geometry accessible through a higher-dimensional construction.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1016/1385-7258(81)90016-0"
      },
      {
        "label": "Both parts · author’s university repository",
        "url": "https://pure.tue.nl/ws/files/4344195/597566.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "tilings",
      "body": "<p>Five families of parallel lines form a pentagrid. Its intersections and cells can be used to organize a rhombus tiling, replacing an apparently irregular planar pattern by a construction with algebraic coordinates.</p><p>The matching conditions and grid parameters matter: an arbitrary arrangement of rhombi is not automatically a Penrose tiling. A full reading should explain the dual construction and the regularity assumptions before treating exceptional grids. [[work:de-bruijn-1981-2|Part II]] continues the theory. Modern cut-and-project terminology can clarify the geometry, but should be attached to the actual construction rather than used to claim that every quasiperiodic tiling is covered by this memoir.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    },
    "chronologyOrder": 1
  },
  {
    "id": "de-bruijn-1981-2",
    "authors": [
      "de-bruijn"
    ],
    "year": 1981,
    "title": "Algebraic theory of Penrose’s non-periodic tilings of the plane. II",
    "originalTitle": "Algebraic theory of Penrose’s non-periodic tilings of the plane. II",
    "language": "English",
    "publication": "Indagationes Mathematicae 43, no. 1 (1981), pp. 53–66.",
    "doi": "10.1016/1385-7258(81)90017-2",
    "summary": "The continuation of the algebraic analysis of Penrose tilings, including the relation between matching conditions and the grid construction.",
    "links": [
      {
        "label": "Original publication · publisher record",
        "url": "https://doi.org/10.1016/1385-7258(81)90017-2"
      },
      {
        "label": "Both parts · author’s university repository",
        "url": "https://pure.tue.nl/ws/files/4344195/597566.pdf"
      }
    ],
    "editorialGuide": {
      "subject": "tilings",
      "body": "<p>This installment continues the correspondence between algebraic grid data and Penrose tilings established in [[work:de-bruijn-1981-1|Part I]]. The direction of each implication should be explicit: producing a tiling from grid parameters and recovering grid structure from a tiling are different tasks.</p><p>Degenerate intersections and exceptional parameter choices cannot be handled by pretending that every grid is generic. The future reading should retain the author’s distinctions and show the local configurations involved with drawings. The repository provides a combined scan, but its access notice permits consultation rather than unrestricted republication. Our own explanatory diagrams and interactive pentagrids can be developed independently of reproducing the protected text.</p>",
      "rights": "The original is linked for consultation. Permission to reproduce its full text or an English translation here has not been established; this page contains our own reading guide, not the primary text.",
      "checked": "2026-12-18"
    },
    "chronologyOrder": 2
  }
];

export const twentiethPeople = [
  {
    "id": "lorenz",
    "name": "Edward Norton Lorenz",
    "note": "The selected convection-model paper introduced numerical evidence for deterministic nonperiodic flow. Distinct from the physicist Hendrik Lorentz.",
    "source": "https://doi.org/10.1175/1520-0469(1963)020<0130:DNF>2.0.CO;2"
  },
  {
    "id": "sharkovsky",
    "name": "Oleksandr Mykolaiovych Sharkovsky",
    "note": "The selected paper orders the periods possible for continuous self-maps of the real line. Also indexed as A. N. Sharkovskii.",
    "source": "https://www.imath.kiev.ua/~asharkov/publications.html"
  },
  {
    "id": "smale",
    "name": "Stephen Smale",
    "note": "The selected survey develops the geometric organization of smooth dynamical systems.",
    "source": "https://doi.org/10.1090/S0002-9904-1967-11798-1"
  },
  {
    "id": "li-tien-yien",
    "name": "Tien-Yien Li",
    "note": "Coauthor of the 1975 paper on period three and chaos.",
    "source": "https://doi.org/10.2307/2318254",
    "autoSurname": false
  },
  {
    "id": "yorke",
    "name": "James A. Yorke",
    "note": "Coauthor of the 1975 paper on period three and chaos.",
    "source": "https://doi.org/10.2307/2318254"
  },
  {
    "id": "may",
    "name": "Robert M. May",
    "note": "The selected article made complicated behavior in elementary population recurrences widely accessible.",
    "source": "https://doi.org/10.1038/261459a0",
    "autoSurname": false
  },
  {
    "id": "feigenbaum",
    "name": "Mitchell J. Feigenbaum",
    "note": "The selected paper develops heuristic renormalization and scaling arguments for period doubling.",
    "source": "https://doi.org/10.1007/BF01020332"
  },
  {
    "id": "chow",
    "name": "Wei-Liang Chow",
    "note": "The selected paper establishes the algebraicity of closed complex analytic subsets of projective space.",
    "source": "https://doi.org/10.2307/2372375"
  },
  {
    "id": "serre",
    "name": "Jean-Pierre Serre",
    "note": "FAC and GAGA develop coherent sheaves, cohomology, and algebraic–analytic comparison.",
    "source": "https://doi.org/10.2307/1969915"
  },
  {
    "id": "grothendieck",
    "name": "Alexander Grothendieck",
    "note": "The two-part Tôhoku memoir develops categorical homological algebra and its application to sheaves.",
    "source": "https://doi.org/10.2748/tmj/1178244839"
  },
  {
    "id": "hironaka",
    "name": "Heisuke Hironaka",
    "note": "The two-part memoir proves resolution of algebraic singularities in characteristic zero.",
    "source": "https://doi.org/10.2307/1970486"
  },
  {
    "id": "siegel",
    "name": "Carl Ludwig Siegel",
    "note": "The selected works concern Diophantine approximation, quadratic forms, and the geometry of numbers.",
    "source": "https://ci.nii.ac.jp/ncid/BA41355995"
  },
  {
    "id": "deligne",
    "name": "Pierre Deligne",
    "note": "The selected memoirs concern the Weil conjectures, weights, and the arithmetic fundamental group of the projective line minus three points.",
    "source": "https://doi.org/10.1007/BF02684373"
  },
  {
    "id": "milnor",
    "name": "John W. Milnor",
    "note": "The selected papers distinguish smooth, combinatorial, and topological structures and organize homotopy spheres.",
    "source": "https://doi.org/10.2307/1969983"
  },
  {
    "id": "kervaire",
    "name": "Michel A. Kervaire",
    "note": "Coauthor of the group-theoretic study of homotopy spheres.",
    "source": "https://doi.org/10.2307/1970128"
  },
  {
    "id": "berger",
    "name": "Robert Berger",
    "note": "The selected memoir proves the undecidability of the domino problem for the infinite plane.",
    "source": "https://doi.org/10.1090/memo/0066"
  },
  {
    "id": "robinson-raphael",
    "name": "Raphael M. Robinson",
    "note": "The selected tiling paper develops hierarchical forcing and nonperiodicity. Distinct from Julia Robinson and Abraham Robinson.",
    "source": "https://doi.org/10.1007/BF01418780"
  },
  {
    "id": "de-bruijn",
    "name": "Nicolaas Govert de Bruijn",
    "note": "The selected two-part memoir gives an algebraic theory of Penrose tilings using pentagrids.",
    "source": "https://doi.org/10.1016/1385-7258(81)90016-0",
    "surname": "de Bruijn"
  }
];

export const twentiethBibliography = {
  "lorenz-1963": {
    "type": "article",
    "journal": "Journal of the Atmospheric Sciences",
    "volume": "20, no. 2",
    "pages": "130--141"
  },
  "sharkovsky-1964": {
    "type": "article",
    "journal": "Ukrainskii Matematicheskii Zhurnal",
    "volume": "16, no. 1",
    "pages": "61--71"
  },
  "smale-1967": {
    "type": "article",
    "journal": "Bulletin of the American Mathematical Society",
    "volume": "73, no. 6",
    "pages": "747--817"
  },
  "li-yorke-1975": {
    "type": "article",
    "journal": "The American Mathematical Monthly",
    "volume": "82, no. 10",
    "pages": "985--992"
  },
  "may-1976": {
    "type": "article",
    "journal": "Nature",
    "volume": "261",
    "pages": "459--467"
  },
  "feigenbaum-1978": {
    "type": "article",
    "journal": "Journal of Statistical Physics",
    "volume": "19, no. 1",
    "pages": "25--52"
  },
  "chow-1949": {
    "type": "article",
    "journal": "American Journal of Mathematics",
    "volume": "71, no. 4",
    "pages": "893--914"
  },
  "serre-1955": {
    "type": "article",
    "journal": "Annals of Mathematics, Second Series",
    "volume": "61, no. 2",
    "pages": "197--278"
  },
  "serre-1956": {
    "type": "article",
    "journal": "Annales de l’Institut Fourier",
    "volume": "6",
    "pages": "1--42"
  },
  "grothendieck-1957-1": {
    "type": "article",
    "journal": "Tohoku Mathematical Journal, Second Series",
    "volume": "9, no. 2",
    "pages": "119--183"
  },
  "grothendieck-1957-2": {
    "type": "article",
    "journal": "Tohoku Mathematical Journal, Second Series",
    "volume": "9, no. 3",
    "pages": "185--221"
  },
  "hironaka-1964-1": {
    "type": "article",
    "journal": "Annals of Mathematics, Second Series",
    "volume": "79, no. 1",
    "pages": "109--203"
  },
  "hironaka-1964-2": {
    "type": "article",
    "journal": "Annals of Mathematics, Second Series",
    "volume": "79, no. 2",
    "pages": "205--326"
  },
  "siegel-1929": {
    "type": "book",
    "publisher": "Verlag der Akademie der Wissenschaften",
    "series": "Abhandlungen der Preußischen Akademie der Wissenschaften, Physikalisch-mathematische Klasse",
    "number": "1"
  },
  "siegel-1935": {
    "type": "article",
    "journal": "Annals of Mathematics, Second Series",
    "volume": "36, no. 3",
    "pages": "527--606"
  },
  "siegel-1945": {
    "type": "article",
    "journal": "Annals of Mathematics, Second Series",
    "volume": "46, no. 2",
    "pages": "340--347"
  },
  "deligne-1974": {
    "type": "article",
    "journal": "Publications Mathématiques de l’IHÉS",
    "volume": "43",
    "pages": "273--307"
  },
  "deligne-1980": {
    "type": "article",
    "journal": "Publications Mathématiques de l’IHÉS",
    "volume": "52",
    "pages": "137--252"
  },
  "deligne-1989": {
    "type": "incollection",
    "volume": "16",
    "booktitle": "Galois Groups over \\(\\mathbb Q\\)",
    "series": "Mathematical Sciences Research Institute Publications",
    "publisher": "Springer",
    "pages": "79--297"
  },
  "milnor-1956": {
    "type": "article",
    "journal": "Annals of Mathematics, Second Series",
    "volume": "64, no. 2",
    "pages": "399--405"
  },
  "milnor-1961": {
    "type": "article",
    "journal": "Annals of Mathematics, Second Series",
    "volume": "74, no. 3",
    "pages": "575--590"
  },
  "kervaire-milnor-1963": {
    "type": "article",
    "journal": "Annals of Mathematics, Second Series",
    "volume": "77, no. 3",
    "pages": "504--537"
  },
  "berger-1966": {
    "type": "book",
    "publisher": "American Mathematical Society",
    "series": "Memoirs of the American Mathematical Society",
    "number": "66",
    "note": "72 pages"
  },
  "robinson-1971": {
    "type": "article",
    "journal": "Inventiones Mathematicae",
    "volume": "12",
    "pages": "177--209"
  },
  "de-bruijn-1981-1": {
    "type": "article",
    "journal": "Indagationes Mathematicae",
    "volume": "43, no. 1",
    "pages": "39--52"
  },
  "de-bruijn-1981-2": {
    "type": "article",
    "journal": "Indagationes Mathematicae",
    "volume": "43, no. 1",
    "pages": "53--66"
  }
};

export const twentiethTerms = {
  "lorenz-1963": [
    "dynamical systems",
    "Lorenz attractor",
    "Lorentz attractor",
    "deterministic chaos",
    "convection",
    "sensitive dependence",
    "ordinary differential equations"
  ],
  "sharkovsky-1964": [
    "dynamical systems",
    "Sharkovsky ordering",
    "Sharkovskii theorem",
    "periodic points",
    "interval maps",
    "period three"
  ],
  "smale-1967": [
    "dynamical systems",
    "hyperbolic dynamics",
    "horseshoe",
    "structural stability",
    "Axiom A",
    "stable manifolds"
  ],
  "li-yorke-1975": [
    "dynamical systems",
    "period three implies chaos",
    "3 implies chaos",
    "Li Yorke chaos",
    "scrambled set",
    "interval maps"
  ],
  "may-1976": [
    "dynamical systems",
    "logistic map",
    "population dynamics",
    "period doubling",
    "bifurcation",
    "discrete time"
  ],
  "feigenbaum-1978": [
    "dynamical systems",
    "period doubling",
    "universality",
    "renormalization",
    "Feigenbaum constant",
    "unimodal maps"
  ],
  "chow-1949": [
    "algebraic geometry",
    "Chow theorem",
    "complex projective space",
    "analytic varieties",
    "projective varieties",
    "algebraization"
  ],
  "serre-1955": [
    "algebraic geometry",
    "FAC",
    "coherent sheaves",
    "sheaf cohomology",
    "affine varieties",
    "projective varieties",
    "vanishing"
  ],
  "serre-1956": [
    "algebraic geometry",
    "GAGA",
    "algebraic analytic comparison",
    "coherent sheaves",
    "complex projective varieties",
    "analytification"
  ],
  "grothendieck-1957-1": [
    "algebraic geometry",
    "Tohoku",
    "Tôhoku",
    "homological algebra",
    "abelian categories",
    "derived functors",
    "injective objects",
    "sheaf cohomology"
  ],
  "grothendieck-1957-2": [
    "algebraic geometry",
    "Tohoku",
    "Tôhoku",
    "homological algebra",
    "Ext sheaves",
    "local to global spectral sequence",
    "sheaves of modules"
  ],
  "hironaka-1964-1": [
    "algebraic geometry",
    "resolution of singularities",
    "characteristic zero",
    "blowups",
    "nonsingular varieties",
    "desingularization"
  ],
  "hironaka-1964-2": [
    "algebraic geometry",
    "resolution of singularities",
    "characteristic zero",
    "permissible centers",
    "blowups",
    "desingularization"
  ],
  "siegel-1929": [
    "number theory",
    "Diophantine approximation",
    "integral points",
    "Diophantine equations",
    "curves",
    "Siegel theorem"
  ],
  "siegel-1935": [
    "number theory",
    "quadratic forms",
    "Siegel modular forms",
    "theta series",
    "mass formula",
    "local densities",
    "representation numbers"
  ],
  "siegel-1945": [
    "number theory",
    "geometry of numbers",
    "random lattices",
    "Siegel mean value theorem",
    "unimodular lattices",
    "lattice point counting"
  ],
  "deligne-1974": [
    "number theory",
    "algebraic geometry",
    "Weil conjectures",
    "finite fields",
    "etale cohomology",
    "Frobenius eigenvalues",
    "weights"
  ],
  "deligne-1980": [
    "number theory",
    "algebraic geometry",
    "Weil II",
    "weights",
    "mixed sheaves",
    "l-adic cohomology",
    "etale cohomology",
    "exponential sums"
  ],
  "deligne-1989": [
    "number theory",
    "algebraic geometry",
    "projective line minus three points",
    "P1 minus 0 1 infinity",
    "fundamental group",
    "tangential base points",
    "mixed Tate motives",
    "Galois action"
  ],
  "milnor-1956": [
    "topology",
    "differential topology",
    "exotic spheres",
    "smooth structures",
    "seven sphere",
    "sphere bundles",
    "characteristic classes"
  ],
  "milnor-1961": [
    "topology",
    "Hauptvermutung",
    "triangulations",
    "finite complexes",
    "piecewise linear topology",
    "combinatorial equivalence"
  ],
  "kervaire-milnor-1963": [
    "topology",
    "homotopy spheres",
    "exotic spheres",
    "connected sum",
    "h cobordism",
    "stable homotopy groups",
    "parallelizable manifolds"
  ],
  "berger-1966": [
    "tilings",
    "tiling",
    "domino problem",
    "Wang tiles",
    "undecidability",
    "aperiodic tiles",
    "computability"
  ],
  "robinson-1971": [
    "tilings",
    "tiling",
    "Robinson tiles",
    "aperiodic tilings",
    "hierarchical squares",
    "matching rules",
    "domino problem",
    "undecidability"
  ],
  "de-bruijn-1981-1": [
    "tilings",
    "tiling",
    "Penrose tilings",
    "pentagrid",
    "de Bruijn grids",
    "cut and project",
    "rhombus tilings",
    "quasiperiodic tilings"
  ],
  "de-bruijn-1981-2": [
    "tilings",
    "tiling",
    "Penrose tilings",
    "pentagrid",
    "de Bruijn grids",
    "matching rules",
    "rhombus tilings",
    "nonperiodicity"
  ]
};

export const twentiethEnglish = {
  "grothendieck-1957-1": {
    "status": "inspected",
    "translator": "Marcia L. Barr and Michael Barr",
    "dateLabel": "11 November 2011",
    "format": "PDF",
    "url": "https://www.math.mcgill.ca/barr/papers/gk.pdf",
    "evidenceUrl": "https://www.math.mcgill.ca/barr/papers/gk.pdf",
    "checked": "2026-12-18",
    "scope": "The combined Tôhoku memoir in Some Aspects of Homological Algebra; this record identifies the first installment.",
    "note": "The translator credits and combined contents were inspected. Access to this translation does not establish permission to republish it. No primary text from it is rendered here."
  },
  "grothendieck-1957-2": {
    "status": "inspected",
    "translator": "Marcia L. Barr and Michael Barr",
    "dateLabel": "11 November 2011",
    "format": "PDF",
    "url": "https://www.math.mcgill.ca/barr/papers/gk.pdf",
    "evidenceUrl": "https://www.math.mcgill.ca/barr/papers/gk.pdf",
    "checked": "2026-12-18",
    "scope": "The combined Tôhoku memoir in Some Aspects of Homological Algebra; this record identifies the second installment.",
    "note": "The combined translation continues through the local and global Ext chapters. No permission for full HTML republication has been established."
  },
  "siegel-1929": {
    "status": "located",
    "availability": "bibliographic-record",
    "translator": "Clemens Fuchs",
    "dateLabel": "2014 copyright · published 2015",
    "format": "Published translation with commentary",
    "url": "https://link.springer.com/book/10.1007/978-88-7642-520-2",
    "evidenceUrl": "https://link.springer.com/book/10.1007/978-88-7642-520-2",
    "checked": "2026-12-18",
    "scope": "On Some Applications of Diophantine Approximations, with commentary by Clemens Fuchs and Umberto Zannier.",
    "note": "The publisher identifies the English edition. Its complete text has not been inspected or republished here; the modern translation has its own copyright.",
    "action": "View the English edition",
    "year": 2015
  },
  "sharkovsky-1964": {
    "status": "listed",
    "translator": null,
    "dateLabel": "1995",
    "format": "Published English translation · bibliography listing",
    "url": "https://www.imath.kiev.ua/~asharkov/publications.html",
    "evidenceUrl": "https://www.scholarpedia.org/article/Sharkovsky_ordering",
    "checked": "2026-12-18",
    "scope": "Coexistence of cycles of a continuous map of the line into itself, International Journal of Bifurcation and Chaos 5 (1995), pp. 1263–1273.",
    "note": "The English publication is identified in the author’s bibliography and the Scholarpedia account. The complete translation and translator credit have not yet been inspected; it is not counted as verified English access."
  },
  "serre-1955": {
    "status": "inspected",
    "translator": "Piotr Achinger and Łukasz Krupa; revised by J. S. Milne",
    "dateLabel": "25 October 2024",
    "format": "PDF",
    "url": "https://www.jmilne.org/math/Documents/fac.pdf",
    "evidenceUrl": "https://www.jmilne.org/math/Documents/index.html",
    "checked": "2026-12-18",
    "scope": "Complete FAC translation, 80 PDF pages, including the introduction, three chapters, and bibliography.",
    "note": "The opening credits the earlier Achinger–Krupa translation and identifies this as a revision. The contents and credits were inspected; the full translation has not been collated against the French. No permission for full HTML republication has been established."
  },
  "deligne-1974": {
    "status": "inspected",
    "translator": "Evgeny Goncharov; revised version by J. S. Milne",
    "dateLabel": "24 October 2021",
    "format": "PDF",
    "url": "https://www.jmilne.org/math/Documents/DeligneWeilI.pdf",
    "evidenceUrl": "https://www.jmilne.org/math/Documents/index.html",
    "checked": "2026-12-18",
    "scope": "Complete Weil I translation, 31 PDF pages with all eight numbered sections.",
    "note": "The opening identifies Goncharov’s translation as its basis and dates this version. The full mathematical text has not been collated against the French. No permission for full HTML republication has been established."
  },
  "deligne-1989": {
    "status": "inspected",
    "translator": "J. S. Milne",
    "dateLabel": "30 June 2024",
    "format": "PDF",
    "url": "https://www.jmilne.org/math/Documents/Deligne1989.pdf",
    "evidenceUrl": "https://www.jmilne.org/math/Documents/index.html",
    "checked": "2026-12-18",
    "scope": "Partial translation only: §§5–6, algebraic geometry in a tannakian category and the fundamental group of a tannakian category; 11 PDF pages.",
    "note": "The opening explicitly limits this translation to two sections of the much longer memoir. This does not supply an English translation of the complete paper. No permission for full HTML republication has been established."
  }
};

export const twentiethCitations = [
  {
    "from": "deligne-1974",
    "to": "weil-1949",
    "url": "https://numdam.org/articles/10.1007/BF02684373/",
    "locator": "Bibliography, reference [4]",
    "evidence": "Reference [4] identifies A. Weil, Numbers of solutions of equations in finite fields, Bulletin of the American Mathematical Society 55 (1949), pp. 497–508."
  },
  {
    "from": "feigenbaum-1978",
    "to": "may-1976",
    "url": "https://link.springer.com/article/10.1007/BF01020332",
    "locator": "References, item 5",
    "evidence": "The publisher’s reference list identifies R. M. May, Nature 261, 459 (1976), the population-model article recorded here."
  }
];
