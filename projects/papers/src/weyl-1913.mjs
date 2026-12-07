// Independent translation of the public-domain 1913 first edition. Scope is explicit.
export const weyl1913Work={
  "id": "weyl-1913",
  "authors": [
    "weyl"
  ],
  "year": 1913,
  "title": "The idea of the Riemann surface",
  "originalTitle": "Die Idee der Riemannschen Fläche",
  "language": "German",
  "edition": "Partial reading · Preface and §1",
  "publication": "Leipzig and Berlin: B. G. Teubner, 1913. Mathematische Vorlesungen an der Universität Göttingen, vol. V.",
  "summary": "An intrinsic foundation for Riemann surfaces, from analytic continuation to topology and uniformization. Independent modern-English translation of the complete preface and §1, with the original contents; the rest of the first edition remains to be translated.",
  "links": [
    {
      "label": "1913 first edition · University of Toronto scan",
      "url": "https://archive.org/details/dieideederrieman00weyluoft"
    },
    {
      "label": "German source text · OCR",
      "url": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt"
    },
    {
      "label": "Later revised English edition · MacLane / Dover · separate edition",
      "url": "https://store.doverpublications.com/products/9780486470047"
    }
  ],
  "externalReferences": [
    {
      "author": "Karl Weierstrass",
      "title": "Definition of analytic functions of one variable by algebraic differential equations",
      "publication": "Written 1842; Mathematische Werke, vol. 1 (1894), especially pp. 83–84.",
      "url": "https://archive.org/details/mathematischewe01weie",
      "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
      "locator": "§1 · Footnote on printed p. 2",
      "evidence": "Weyl identifies the memoir, date of composition, collected volume, publication date, and pages in his footnote on analytic continuation."
    }
  ],
  "citationChecked": "7 December 2026"
};
export const weyl1913Bibliography={type:'book',publisher:'B. G. Teubner',address:'Leipzig and Berlin',series:'Mathematische Vorlesungen an der Universität Göttingen',volume:'V',edition:'First'};
export const weyl1913People=[{id:'max-noether',name:'Max Noether',source:'https://mathshistory.st-andrews.ac.uk/Biographies/Noether_Max/',note:'The algebraic geometer named alongside Clebsch and Brill in Weyl’s 1913 preface. Distinct from his daughter Emmy Noether.'}];
export const weyl1913Citations=[{from:'weyl-1913',to:'riemann-1857',anchor:'w13-continuation',locator:'§1 · Author footnote, printed p. 2; Riemann, Works, second edition, pp. 88–89',url:"https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",evidence:'Weyl explicitly cites the opening pages of Riemann’s 1857 Theory of Abelian Functions in his account of analytic continuation.'}];
export const passagesWeyl1913=[
  {
    "id": "w13-preface-1",
    "section": 0,
    "label": "Preface · Aim and influences",
    "text": "<p>This book gives the main substance of a course I delivered at the University of Göttingen in the winter semester of 1911–12. Its principal aim was to develop the fundamental ideas of Riemann’s theory of functions in a form fully meeting modern demands for rigor. No such rigorous account has yet appeared: in particular, one that establishes the fundamental concepts and theorems of <i>Analysis situs</i> entering function theory by exact set-theoretic proofs, rather than appealing to intuitive plausibility. The scientific work still needed here may perhaps not rank very highly as an achievement. Nevertheless, I believe I can claim to have searched seriously and conscientiously for the simplest and most appropriate methods leading to this goal. In several places I have had to take paths different from those that became traditional after the appearance of C. Neumann’s classical book on <i>Riemann’s Theory of Abelian Integrals</i> (1865). To a much greater extent than the citations reveal, I have benefited from Brouwer’s fundamental topological investigations of recent years, whose intellectual precision and concentration command admiration. I quietly hope that something of the spirit animating his work has also come to life in this book.</p>",
    "type": "Historical scope",
    "title": "Rigor as a stated aim",
    "note": "The date is 1913: “modern” here means Weyl’s own mathematical setting. His account begins with analytic continuation and later defines surfaces intrinsically. It should not be read as the definition already given in [[work:riemann-1851|Riemann’s 1851 dissertation]]. The latter introduces surfaces spread over a complex plane in §5.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-preface-2",
    "section": 0,
    "label": "Preface · Curves and proof",
    "text": "<p>It used to be customary—and, as far as I can see, remains customary in every account of the theory of Riemann surfaces—to take over the notion of a curve, apparently given to us by sensory intuition, without fixing it conceptually. Properties that seem intuitively evident in this picture, such as the statement that a curve has two banks, are then used naively. But intuitive evidence does not relieve us—there can be no doubt of this today—of the need to prove these truths, ultimately on the basis of the axioms of arithmetic. Such proofs become necessary at least once these fluid intuitions have expanded into general abstract concepts, as the procedure of mathematics as an exact science requires, and have, as it were, solidified within them. The general mathematical concept of a continuous curve certainly covers much for which we find no counterpart in intuition. An exact set-theoretic foundation for the topological concepts and theorems needed in Riemann’s function theory is all the more necessary because the “points” making up the basic objects—curves and surfaces—need not be spatial points in the ordinary sense. They may instead be arbitrary mathematical objects of another kind, such as function elements. Nor may we avoid the difficulties of the general concept of a curve by specializing to continuously differentiable curves, analytic curves, or even polygons. Within <i>Analysis situs</i> this is certainly inadmissible, since the discipline requires a concept of curve invariant under arbitrary continuous one-to-one point transformations with continuous inverses.</p>",
    "type": "Definitions in context",
    "title": "The points need not be points of physical space",
    "note": "Weyl explicitly allows a point to be an analytic function element. “Continuous one-to-one transformations with continuous inverses” states the homeomorphisms relevant to his topological argument; no smoothness is implied. His warning about curves is not a theorem that every arbitrary continuous image has two banks.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-preface-3",
    "section": 0,
    "label": "Preface · The idea and its logical net",
    "text": "<p>It cannot be denied that the discovery of the generality of concepts such as “function” and “curve”—a generality extending far beyond all our intuitions—and the demand for logical rigor, productive and indeed necessary though they have been for our science, have also brought unhealthy developments into present-day mathematics. Some mathematical work, striving to pursue these concepts to their finest details and distortions, or to grasp them in their widest outlines, has evaporated into emptiness or trickled into side channels, losing contact with the living stream of science. The idea of a Riemann surface, too, requires many abstract and subtle concepts and arguments if its presentation is to meet present-day demands for exactness. Yet a slightly sharper look shows that this whole many-meshed logical web—in which a beginner may become entangled—is not what fundamentally matters. It is only the net with which we raise the actual idea, simple, great, and divine in its essence, from what Plato calls the realm beyond place, like a pearl from the sea, to the surface of our intellectual world. To grasp the core enclosed by this fabric of delicate and painstaking concepts—the life, true substance, and inner value of the theory—a book, or even a teacher, can offer only scant indications. Each person must struggle afresh for understanding.</p>",
    "type": "Author’s perspective",
    "title": "This is Weyl’s philosophy of exposition",
    "note": "The image of a net explains his presentation; it does not weaken the mathematical hypotheses in the subsequent definitions. His concern with overly broad abstractions accompanies, rather than replaces, his demand for exact proofs.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-preface-4",
    "section": 0,
    "label": "Preface · The surface comes first",
    "text": "<p>One still sometimes encounters the view that a Riemann surface is merely a “picture”: a means—admittedly very valuable and suggestive—of representing and visualizing the multiple values of functions. This view is fundamentally mistaken. The Riemann surface is an indispensable substantive part of the theory; it is its very foundation. Nor is it something distilled more or less artificially from analytic functions after the fact. It must be regarded as prior to them, as the soil in which functions first grow and flourish. Admittedly, Riemann himself somewhat obscured this true relationship between functions and the surface through the form of his exposition, perhaps only because he did not wish to confront his contemporaries with excessively unfamiliar ideas. He also obscured it by speaking only of many-sheeted covering surfaces spread over the plane with isolated winding points—the objects still most readily called to mind when Riemann surfaces are mentioned—and not using the more general conception, later clarified by Klein. Its characteristic feature is that the connection to the plane of an independent complex variable, and indeed to three-dimensional point space altogether, is broken in principle. There can be no doubt that only in Klein’s conception do Riemann’s fundamental ideas fully display their natural simplicity and their living, decisive force. This conviction underlies the present book.</p>",
    "type": "Historical distinction",
    "title": "A later intrinsic viewpoint",
    "note": "This assessment belongs to Weyl. Riemann’s 1851 §5 describes sheet connections over a chosen plane; Weyl advocates treating the surface independently of such a projection. In particular, an illustration of sheets and branch cuts should not silently be replaced by an arbitrary modern complex manifold in the earlier dissertation.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-preface-5",
    "section": 0,
    "label": "Preface · Plan of the two chapters",
    "text": "<p>The contents are arranged as follows. Chapter I has three tasks: first, to explain precisely the relationship of Weierstrass’s concepts “analytic function” and “analytic configuration” to the idea of the Riemann surface (§§1–7); second, to establish rigorously the concept of a surface in general and of a Riemann surface in particular (§§4–7); and third, to give an exact foundation for the topological theorems indispensable to Riemann’s function theory (§§8–11). In these topological investigations, the concept of a covering surface, so important for uniformization, plays a much larger role—and rightly, I believe—than is usually assigned to it.</p><p>Chapter II deals above all with the fundamental problem of Riemann’s function theory: finding the functions belonging to a given Riemann surface, especially a closed one. The existence proofs follow the route Riemann envisaged, using the so-called Dirichlet principle (§§12–15). Hilbert showed that this route was practicable by giving a reliable proof of the Dirichlet minimum principle, formerly regarded as evident but later challenged by Weierstrass. By drawing on work following Hilbert’s, and by using a previously unpublished approach of my own substantially simpler than Riemann’s and Hilbert’s, I have been able to make the proof sufficiently transparent to rival, if not surpass in simplicity, the alternating method devised by Schwarz and C. Neumann, hitherto the only method presented in textbooks. Its breadth is demonstrated by its applicability, without modification, to nonclosed Riemann surfaces, a circumstance especially beneficial to uniformization theory.</p><p>Sections 16–18 then outline the systematic theory of functions on a closed Riemann surface following from the existence theorems. They give only enough to make clear the fruitfulness of Riemann’s fundamental idea for function theory, and to show the governing role played in the realm of functions by the genus arising from topology. Contrary to customary practice, I retain the normalization of Abelian integrals that emerges directly from the proof of the existence theorems, in which real and imaginary parts must be separated. This normalization has the advantage of being independent of any cutting of the surface. The final sections (§§19–21) concern uniformization, boldly outlined by Klein and Poincaré and recently placed on a broad foundation by Koebe. We thereby enter the temple in which the divinity—if I may use the image—is restored to itself from the earthly confinement of its particular realizations. In the symbol of the two-dimensional non-Euclidean crystal, the archetype of Riemann surfaces itself becomes visible, as far as possible, pure and freed from obscurities and accidents. It was therefore clear that the decisive results of uniformization theory belonged in this book.</p>",
    "type": "Reading guide",
    "title": "The announced results come later",
    "note": "This is the author’s prospectus, not a proof of the existence or uniformization theorems. The present reading contains the preface and §1; §§2–21 remain untranslated here. “Closed” and “nonclosed” retain the distinctions of the 1913 book. Later sections must supply their precise hypotheses before any theorem is applied.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-preface-6",
    "section": 0,
    "label": "Preface · Omissions and terminology",
    "text": "<p>In preparing the manuscript, I benefited greatly from an account of my lectures written by Mr. Frankfurther for the mathematical reading room here. I wish to express my sincere thanks for his careful and devoted work. In addition to the material reproduced here, those lectures contained an outline of elliptic functions, treated algebraic functions more fully, and presented the Riemann–Weierstrass solution of Jacobi’s inversion problem by means of theta series. I have now omitted these matters because they have little fundamental importance for the idea of the Riemann surface. Not entirely without regret, I have also refrained from building a bridge from Riemann’s function-theoretic standpoint to the curve-theoretic conception of Clebsch, Brill, and [[person:max-noether|Noether]]. The citations nevertheless open paths to the literature on these and other developments of Riemann’s theory. At the same time, though incompletely and in faint outline, they provide a history of the leading ideas governing this most important part of function theory.</p><p>Some may think I have been too lavish in coining words. I do not believe, however, that I have anywhere violated the principle that established terminology must not be disturbed. Beyond that, every author has not merely the right but the duty—provided the book has enough inner substance to matter as a whole—to give the material its own form and a fitting, adequate expression. This may cause some inconvenience to readers wishing to survey individual sections quickly or compare them with the arguments of other works. Nevertheless, by setting names of concepts in bold at their introduction, and by supplying a detailed subject index at the end, I hope to have provided sufficiently for ease of reference.</p>",
    "type": "Names and scope",
    "title": "Noether here is Max Noether",
    "note": "The curve-theoretic work of Clebsch, Brill, and Noether concerns [[person:max-noether|Max Noether]], not Emmy Noether. The source’s mention must therefore not link to our record for Emmy Noether’s 1918 paper. “Analytic configuration” renders Weyl’s <i>analytisches Gebilde</i>; its definition begins in §2.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-preface-7",
    "section": 0,
    "label": "Preface · Prerequisites and acknowledgments",
    "text": "<p>I need assume little prior knowledge of the subject, certainly no more than is contained, for example, in the first volume of Osgood’s well-known <i>Textbook of Function Theory</i> (second edition, Leipzig: B. G. Teubner, 1912). I assume familiarity with the simplest examples of many-sheeted Riemann surfaces and with the symbolism of group theory. Reading the book does, however, require a considerable degree of training in abstract mathematics. One must know how, amid apparently complicated concepts and arguments, never to lose sight of the internally simple fundamental ideas around which the whole is centered.</p><p>The most important of these ideas, insofar as they do not come directly from Riemann, are due to the man to whom I have been permitted to dedicate this book in sincere and heartfelt admiration. Despite his many other commitments and his impaired health, Privy Councillor Klein took the time to discuss the whole subject with me in repeated conversations. His remarks led me in several places to replace my original exposition with a more correct and appropriate one, and I owe him the deepest gratitude. I also warmly thank my friends Koebe, Groß, Bieberbach, and Weitzenböck for many suggestions for improvement and for help with corrections. I can no longer determine how much of what may be new here goes back to earlier conversations with Koebe. Dr. Groß, who helped with the proofreading with indescribable care, first encouraged me to prepare for publication the course on Riemann’s function theory that he attended in the winter semester of 1911–12. Finally, I thank B. G. Teubner for the familiar care bestowed on the typesetting and production of the resulting book.</p><p>Göttingen, April 1913.<br>Hermann Weyl.</p>",
    "type": "Attribution",
    "title": "The dedication is to Felix Klein",
    "note": "The first edition is dedicated to Felix Klein. This reading translates Weyl’s own 1913 text independently; it does not reproduce Gerald R. MacLane’s later translation of the revised edition.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-elements",
    "section": 1,
    "label": "§1 · Power-series elements",
    "text": "<p>Let \\(z\\) be a complex variable and \\(a\\) a fixed complex number. Following Weierstrass, a <strong>function element with center \\(a\\)</strong> means any series in nonnegative integral powers of \\(z-a\\),</p>\\[\\mathfrak P(z-a)=A_0+A_1(z-a)+A_2(z-a)^2+\\cdots,\\tag{1}\\]<p>that converges somewhere other than \\(z=a\\). Apart from this requirement, the coefficients \\(A_0,A_1,A_2,\\ldots\\) may be arbitrary complex numbers. The convergence set of such a power series consists either of the entire complex \\(z\\)-plane, or of the interior of a circle \\(|z-a|\\lt r\\), with \\(r>0\\), called its circle of convergence, together with some subset of the circumference \\(|z-a|=r\\).</p><p><small><i>Author’s footnote.</i> “Subset” here includes both the whole set and the empty set, which contains no elements.</small></p><p>Inside its circle of convergence—allowing the whole plane as a circle of radius \\(r=\\infty\\)—a function element represents a regular analytic function in Cauchy’s sense. Conversely, elementary function theory tells us that a single-valued regular analytic function can be expanded about \\(a\\) into a power series (1) converging in \\(|z-a|\\lt r\\), provided this neighborhood lies entirely in its region of regularity. The power series then represents only a circular part of the whole function domain.</p>",
    "type": "Precise object",
    "title": "A convergent local expression",
    "note": "The required radius is positive. “Nonnegative” makes explicit the constant term in (1); the German says positive integral powers but displays \\(A_0\\). Boundary convergence is irrelevant to the local analytic element. Arbitrary complex coefficients are admitted, with no assumption of a computable coefficient sequence or an effective convergence bound.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-continuation",
    "section": 1,
    "label": "§1 · Immediate and finite continuation",
    "text": "<p>Starting from the power series, we must seek to extend the definition of the analytic function, initially given only within its circle of convergence, to further regions of the \\(z\\)-plane without losing its analytic character. The means is Weierstrass’s principle of analytic continuation. The plan of gaining as large a region of the \\(z\\)-plane as possible for the function can be carried out in only one way. Single-valuedness, however, is generally lost during analytic continuation. This is no defect: it is a great advantage that many-valued analytic functions thereby become accessible to exact treatment.</p><p><small><i>Author’s footnote.</i> See Weierstrass’s memoir <i>Definition of Analytic Functions of One Variable by Algebraic Differential Equations</i>, written in 1842 and first published in <i>Mathematical Works</i>, vol. 1 (1894), especially pp. 83–84; also the opening pages of [[work:riemann-1857|Riemann’s <i>Theory of Abelian Functions</i>]] (1857), <i>Works</i>, second edition, pp. 88–89; and Osgood’s article in the <i>Encyclopedia</i>, II B 1, no. 13.</small></p><p>If \\(b\\) lies inside \\(|z-a|\\lt r\\), rearranging (1) in powers of \\(z-b\\) gives a new series</p>\\[\\mathfrak Q(z-b)=B_0+B_1(z-b)+B_2(z-b)^2+\\cdots.\\tag{2}\\]<p>This converges at least in \\(|z-b|\\lt r-|b-a|\\), but its radius of convergence may well be larger than \\(r-|b-a|\\). Since (1) and (2) agree wherever their convergence disks overlap, (2) can then extend the definition beyond its original region. We call (2) an <strong>immediate analytic continuation</strong> of (1). The general process of indirect analytic continuation consists of applying immediate continuation an arbitrary finite number of times in succession, just as a general projective transformation can be defined as the composition of an arbitrary number of immediate projective, that is, perspective, transformations.</p>",
    "type": "Proof and example",
    "title": "The overlap forces the values",
    "note": "Within these disks the Taylor expansion at \\(b\\) has coefficients \\(B_k=f^{(k)}(b)/k!\\). Equality on the connected overlap follows from the expansion, and uniqueness follows from the identity theorem. For \\(f(z)=1/(1-z)\\), the expansion about \\(a=0\\) has radius \\(1\\); about \\(b=-1/2\\) it has radius \\(3/2\\), extending farther to the left. This is an example inside Weyl’s stated power-series setting, not a new class of arbitrary functions.",
    "figureHtml": "<figure class=\"editorial-figure\"><svg viewBox=\"0 0 360 225\" role=\"img\" aria-label=\"Two overlapping convergence disks. The second reaches beyond the first; the analytic functions agree in the overlap.\"><circle cx=\"225\" cy=\"115\" r=\"75\" fill=\"#9b57361c\" stroke=\"#9b5736\" stroke-width=\"2\"/><circle cx=\"140\" cy=\"115\" r=\"100\" fill=\"#315c491a\" stroke=\"#315c49\" stroke-width=\"2\"/><path d=\"M140 115H225\" stroke=\"#596654\" stroke-dasharray=\"4 4\"/><circle cx=\"140\" cy=\"115\" r=\"3\" fill=\"#315c49\"/><circle cx=\"225\" cy=\"115\" r=\"3\" fill=\"#9b5736\"/><g font-family=\"Georgia,serif\" font-size=\"15\" fill=\"#315c49\"><text x=\"44\" y=\"25\">Next disk</text><text x=\"245\" y=\"30\" fill=\"#9b5736\">First disk</text><text x=\"162\" y=\"175\">Overlap</text></g></svg><figcaption>The next Taylor expansion may reach farther. The drawing is schematic; the radii in the numerical example are specified in the note.</figcaption></figure>",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-path",
    "section": 1,
    "label": "§1 · Continuation along a curve",
    "text": "<p>Analytic continuation may be carried out along a given curve \\(C\\). This means the following. A curve starting at \\(z=a\\) is given: to each real \\(\\lambda\\) in \\(0\\leq\\lambda\\leq1\\), a point \\(z_\\lambda\\) of the complex plane is assigned continuously, with \\(z_0=a\\) and \\(z_1=c\\). To each parameter value \\(\\lambda\\), assign also a function element \\(\\mathfrak P_\\lambda\\) centered at \\(z_\\lambda\\), with \\(\\mathfrak P_0\\) the given element (1). Require moreover that, for any \\(\\lambda_0\\), on a sufficiently small subarc of \\(C\\), specified by \\(|\\lambda-\\lambda_0|\\leq\\delta\\) for a positive constant \\(\\delta\\), lying wholly inside the convergence disk of \\(\\mathfrak P_{\\lambda_0}\\), all the corresponding elements arise from \\(\\mathfrak P_{\\lambda_0}\\) by immediate analytic continuation. We then say that (1) has been analytically continued along \\(C\\), and call \\(\\mathfrak P_1\\), centered at \\(c\\), the element obtained in this way. Conversely, following \\(C\\) in reverse continues \\(\\mathfrak P_1\\) back to \\(\\mathfrak P_0\\).</p>",
    "type": "Scope",
    "title": "A path is given; continuation is an additional condition",
    "note": "A continuous parameterization of the closed interval is the object Weyl uses. Not every such path admits continuation of every initial element. For example, the element of \\(1/(1-z)\\) at zero cannot be continued as a regular element through \\(z=1\\). The assignment of local analytic elements is extra data, constrained by agreement on neighboring disks.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-unique",
    "section": 1,
    "label": "§1 · Uniqueness along a fixed curve",
    "text": "<p><strong>Analytic continuation along a given curve, if possible, is possible in only one way.</strong> Suppose there were two different continuations \\(\\mathfrak P_\\lambda\\) and \\(\\mathfrak P_\\lambda^*\\). Let \\(\\lambda_0\\) be the infimum of the parameter values at which the corresponding power series disagree. Suppose both elements at \\(\\lambda_0\\) converge in \\(|z-z_{\\lambda_0}|\\lt r\\). We can choose an interval \\(|\\lambda-\\lambda_0|\\leq\\varepsilon\\) whose arc lies entirely inside the disk of radius \\(r/2\\) about \\(z_{\\lambda_0}\\). The elements in each continuation on this arc arise immediately from their respective elements at \\(\\lambda_0\\). Since there are values in the interval at which the two continuations disagree, the elements at \\(\\lambda_0\\) must disagree too. Hence \\(\\lambda_0\\ne0\\). But choose \\(\\lambda_1\\) with \\(0\\leq\\lambda_1\\lt\\lambda_0\\) and \\(\\lambda_1>\\lambda_0-\\varepsilon\\). Both elements at \\(\\lambda_0\\) arise by immediate continuation from the identical elements at \\(\\lambda_1\\), a contradiction. In particular, the terminal element is uniquely determined by the initial element and the continuation curve.</p>",
    "type": "Logical distinction",
    "title": "Uniqueness for one path does not remove monodromy",
    "note": "Two paths with the same endpoints need not give the same element. For the local square root at \\(z=1\\), one circuit around zero changes its value from \\(1\\) to \\(-1\\). Weyl’s assertion fixes the entire path. An equivalent precise proof observes that the parameters where two continuations agree form both an open and a closed subset of the connected interval: local agreement propagates by the identity theorem.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-finite",
    "section": 1,
    "label": "§1 · A finite chain suffices",
    "text": "<p>We must also check that the initial element can reach the terminal element by finitely many immediate continuations, whose centers occur successively along \\(C\\). If any element has infinite convergence radius, all do, including the initial one, and one immediate continuation suffices. Otherwise let \\(r_\\lambda\\) be the finite convergence radius of \\(\\mathfrak P_\\lambda\\). For \\(\\lambda\\) sufficiently close to \\(\\lambda_0\\), the radii differ by less than any prescribed positive amount; hence \\(r_\\lambda\\) depends continuously on \\(\\lambda\\). Indeed, if \\(\\lambda_1\\lt\\lambda_2\\) are close enough that the whole intervening arc lies in the disk of radius \\(r_{\\lambda_1}/2\\) about \\(z_{\\lambda_1}\\), then \\(\\mathfrak P_{\\lambda_2}\\) arises immediately from \\(\\mathfrak P_{\\lambda_1}\\), so</p>\\[r_{\\lambda_2}\\geq r_{\\lambda_1}-|z_{\\lambda_2}-z_{\\lambda_1}|.\\]<p>The arc also lies in the convergence disk of \\(\\mathfrak P_{\\lambda_2}\\), giving in the reverse direction</p>\\[r_{\\lambda_1}\\geq r_{\\lambda_2}-|z_{\\lambda_2}-z_{\\lambda_1}|.\\]<p>Continuity therefore gives a positive minimum radius \\(r^0\\). Choose</p>\\[0=\\lambda_0\\lt\\lambda_1\\lt\\cdots\\lt\\lambda_n=1\\]<p>so that \\(|z_\\lambda-z_{\\lambda_\\nu}|\\lt r^0\\) for \\(\\lambda_\\nu\\leq\\lambda\\leq\\lambda_{\\nu+1}\\), where \\(\\nu=0,\\ldots,n-1\\). In the sequence \\(\\mathfrak P_{\\lambda_0},\\mathfrak P_{\\lambda_1},\\ldots,\\mathfrak P_{\\lambda_n}\\), each element then arises from its predecessor by immediate analytic continuation.</p>",
    "type": "Proof details",
    "title": "Where finiteness enters",
    "note": "The compact interval matters. Continuity and positivity of the radii give \\(r^0>0\\); uniform continuity of the curve then gives a finite subdivision with the stated bound. To justify the reverse inequality, use the local continuation condition on a small common parameter neighborhood, so both elements are reexpansions of one analytic representative. This supplies the local compatibility needed in Weyl’s radius argument.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-critical",
    "section": 1,
    "label": "§1 · Obstruction and nearby paths",
    "text": "<p>If the initial element cannot be continued along all of \\(C\\), there is a definite point on the curve, the “critical point,” at which the process necessarily reaches its limit. More precisely, there is a number \\(\\lambda_0\\), with \\(0\\lt\\lambda_0\\leq1\\), such that continuation along the initial subcurve \\(z=z_\\lambda\\), \\(0\\leq\\lambda\\leq\\lambda_p\\), is possible for \\(\\lambda_p\\lt\\lambda_0\\), but ceases to be possible from \\(\\lambda_p=\\lambda_0\\) onward. The critical point may be the endpoint itself, when \\(\\lambda_0=1\\).</p><p>One more theorem about continuation is important. Suppose two curves \\(z=z^{(1)}(\\lambda)\\) and \\(z=z^{(2)}(\\lambda)\\) start at the same point \\(a\\), end at the same point \\(c\\), and remain sufficiently close to one another. If continuation is possible along the first, it is also possible along the second and yields the same terminal element. “Sufficiently close” means that there is a positive number \\(\\delta\\) such that the conclusion holds whenever</p>\\[|z^{(1)}(\\lambda)-z^{(2)}(\\lambda)|\\lt\\delta\\qquad(0\\leq\\lambda\\leq1).\\]<p>The proof follows at once from the fact that the terminal element can be obtained from the initial element by a finite sequence of immediate continuations.</p>",
    "type": "Quantifiers and terminology",
    "title": "The tolerance depends on a continuable path",
    "note": "Fix the first curve and its continuation before choosing \\(\\delta\\). A finite chain can be chosen with overlap margins; small uniform perturbations preserve that chain and its terminal germ. “Critical point” here means the first obstruction to regular continuation along this parameterized path. It does not mean a point at which the derivative of a regular function vanishes.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  },
  {
    "id": "w13-function",
    "section": 1,
    "label": "§1 · The complete analytic function",
    "text": "<p>We can now state Weierstrass’s general definition: <strong>an analytic function is the collection \\(G\\) of all function elements obtainable from one given function element by analytic continuation.</strong></p><p>Every element of \\(G\\) can be obtained from every other by analytic continuation. Two analytic functions \\(G_1,G_2\\) that have even one function element in common are identical: every element of \\(G_1\\) belongs to \\(G_2\\), and conversely.</p><p>If</p>\\[\\mathfrak P(z-a)=A_0+A_1(z-a)+A_2(z-a)^2+\\cdots\\]<p>is an element belonging to \\(G\\), then \\(A_0\\) is called a value of the analytic function \\(G\\) at \\(z=a\\).</p><p>At first sight, this Weierstrassian conception of a many-valued analytic function as a collection of function elements certainly seems artificial. When speaking of the square root of \\(z\\) or of \\(\\log z\\), one hardly imagines the collection of all power series capable of representing pieces of these many-valued functions. Nevertheless, Weierstrass’s definition, whose simplicity and precision cannot be denied, provides a firm starting point for analytic function theory. By gradually working through it we shall reach Riemann’s conception, in which the independent variable \\(z\\), as well as the dependent variable \\(u\\) hitherto represented by the collection \\(G\\), appears as a single-valued analytic function of a parameter. In general, however, that parameter varies not in a complex plane but on a certain two-dimensional manifold, the so-called Riemann surface.</p><p>First, however, we must extend Weierstrass’s concept of analytic function to that of an analytic configuration.</p>",
    "type": "Precise conclusion",
    "title": "One shared element identifies the continuation class",
    "note": "If \\(H\\) is shared by \\(G_1\\) and \\(G_2\\), reverse a continuation from an initial element to \\(H\\), then follow a continuation from \\(H\\) to any element of the other class. Concatenation proves equality of the two classes. Sharing a numerical value at one point is insufficient; the whole local element must agree. The abstract surface is announced here; its definition comes later in §7.",
    "sourceUrl": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
    "sourceLabel": "1913 German text"
  }
];
export const sectionsWeyl1913=[{id:'w13-preface',title:'Preface and introduction',range:'pp. V–IX',rows:passagesWeyl1913.filter(r=>r.section===0)},{id:'w13-section-1',title:'Weierstrass’s concept of an analytic function',range:'§1 · pp. 1–5',rows:passagesWeyl1913.filter(r=>r.section===1)}];
export const contentsWeyl1913=[[1,"Weierstrass’s concept of an analytic function",1],[2,"The concept of an analytic configuration",5],[3,"The relationship between analytic function and analytic configuration",12],[4,"The concept of a surface",16],[5,"Examples of surfaces",25],[6,"Analytic configurations considered as surfaces",30],[7,"The concept of a Riemann surface",34],[8,"Surfaces of schlicht type",43],[9,"Covering surfaces. Simply connected surfaces. The monodromy theorem and Cauchy’s integral theorem",47],[10,"One-sided and two-sided surfaces. The residue theorem",56],[11,"Integral functions. Genus. Canonical dissection",68],[12,"The Dirichlet integral",78],[13,"The Poisson integral",82],[14,"Approach to the existence theorems. Construction of elementary differentials",91],[15,"Proof of the Dirichlet principle",100],[16,"Relations between differentials on a closed Riemann surface",108],[17,"Single-valued functions as a subclass of additive and multiplicative functions. The Riemann–Roch theorem and Abel’s theorem",117],[18,"The algebraic function field",134],[19,"Uniformization",141],[20,"Riemann surfaces and non-Euclidean transformation groups. Fundamental regions. Poincaré theta series",148],[21,"Conformal self-mapping of a Riemann surface",159]];
export const evidenceWeyl1913={
  "checked": "2026-12-07",
  "edition": "First German edition, B. G. Teubner, Leipzig and Berlin, 1913",
  "scan": "https://archive.org/details/dieideederrieman00weyluoft",
  "text": "https://archive.org/stream/dieideederrieman00weyluoft/dieideederrieman00weyluoft_djvu.txt",
  "translated": [
    {
      "locator": "Preface and introduction, pp. V–IX",
      "passages": [
        "w13-preface-1",
        "w13-preface-2",
        "w13-preface-3",
        "w13-preface-4",
        "w13-preface-5",
        "w13-preface-6",
        "w13-preface-7"
      ]
    },
    {
      "locator": "§1, printed pp. 1–5, ending immediately before the body heading of §2",
      "passages": [
        "w13-elements",
        "w13-continuation",
        "w13-path",
        "w13-unique",
        "w13-finite",
        "w13-critical",
        "w13-function"
      ]
    },
    {
      "locator": "Contents, pp. X–XI",
      "description": "All 21 section titles and starting pages, plus the index and corrections entries."
    }
  ],
  "remaining": "§§2–21, subject index, corrections and additions.",
  "collation": "Draft independent translation from the first-edition German OCR. Not fully collated against page images. The broken displayed continuity inequality in §1 is rendered in words; the two radius inequalities and the critical-parameter condition are restored from the surrounding German argument. Mathematical notation is normalized, while claims remain attributed to Weyl.",
  "coverage": {
    "percent": 5,
    "method": "Approximate source-page coverage: five preface pages and roughly four pages of §1, compared with the preface and approximately 170 numbered pages. Contents alone is not counted toward the estimate. This is a rough page-based estimate, not a character-count audit."
  },
  "rights": {
    "basis": "1913 German first edition is public domain in the United States; German author term also expired at the end of 2025. New translation is independent. No MacLane translation or modern editorial matter is reproduced.",
    "us": "https://www.copyright.gov/circs/circ22.pdf",
    "germany": "https://www.gesetze-im-internet.de/englisch_urhg/englisch_urhg.html",
    "authorDeath": "https://www.ias.edu/hermann-weyl-life",
    "laterEdition": "https://store.doverpublications.com/products/9780486470047"
  }
};
export const editionWeyl1913="<p>This is an independent modern-English translation of the complete preface and introduction and §1 of the <strong>1913 first German edition</strong>, together with its contents. It is a partial reading of the book, not a complete translation. The main text of §§2–21, the index, and the final corrections and additions have not yet been translated. The <a href=\"source-evidence.json\">source and rights record</a> lists the covered intervals and the approximate source-page method behind the completion bar.</p><p>The translation was prepared with AI assistance from the German first-edition OCR supplied with the University of Toronto scan. It has not been fully collated against the page images. Broken OCR formulas in §1 have been reconstructed from the adjacent argument: the continuity condition is expressed in words, the two convergence-radius inequalities are typeset explicitly, and the stopping parameter is written as a quantified condition. The constant term in a power series is described as a nonnegative power. These normalizations are disclosed rather than presented as exact diplomatic transcription.</p><p>Our headings, divisions, drawing, examples, and mathematical notes are editorial and are marked MEx. The first edition’s two §1 footnotes are retained. “Function element” translates <i>Funktionselement</i>; “analytic configuration” translates <i>analytisches Gebilde</i>. The later chapters must supply the definitions and hypotheses for the results announced in the preface.</p><p>The German first edition was published in 1913. Under the <a href=\"https://www.copyright.gov/circs/circ22.pdf\" target=\"_blank\" rel=\"noopener\">U.S. Copyright Office’s duration guidance</a>, its copyright has expired. Weyl died in 1955; Germany’s author term of seventy years, counted from the end of the year, has also expired: see <a href=\"https://www.gesetze-im-internet.de/englisch_urhg/englisch_urhg.html\" target=\"_blank\" rel=\"noopener\">§§64 and 69 of the German Copyright Act</a> and the <a href=\"https://www.ias.edu/hermann-weyl-life\" target=\"_blank\" rel=\"noopener\">Institute for Advanced Study biography</a>. This determination concerns the original edition. Gerald R. MacLane’s English translation of the substantially revised later edition is independently copyrightable; no permission to reproduce it has been established, and none of it is used here. Modern reprint introductions and commentaries are likewise excluded.</p>";
