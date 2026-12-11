// Chapter sketches. All mathematics uses LaTeX delimiters and is rendered by KaTeX.
window.COURSE = {
  "parts": [
    {
      "id": "I",
      "title": "Euclidean geometry"
    },
    {
      "id": "II",
      "title": "Inner product spaces"
    },
    {
      "id": "III",
      "title": "Optional geometric explorations"
    }
  ],
  "chapters": [
    {
      "id": "geometry",
      "part": "I",
      "number": "01",
      "short": "From Platonic solids to four dimensions",
      "title": "Five solids.<br>A fourth dimension.",
      "subtitle": "Begin where Euclid ends: with regular solids. Ask what survives, and what surprises us, when space has another independent direction.",
      "concepts": [
        "Regular polytopes",
        "Symmetry and dimension",
        "Vectors and measurement"
      ],
      "intro": "The final book of Euclid’s Elements constructs and compares the five regular solids. What happens if we ask the same question in four dimensions? There are six answers there, but only three families in every higher dimension. This is our opening puzzle: how can we reason about shapes that we cannot see whole?",
      "sections": [
        {
          "title": "The classification is a starting map.",
          "body": "<p>The tetrahedron, cube, octahedron, dodecahedron, and icosahedron are the five <em>convex regular polyhedra</em>. Their higher-dimensional relatives are called regular polytopes. The classification has an unexpected shape:</p>\n<div class=\"classification-table\"><table><caption>Convex regular polytopes, up to similarity</caption><thead><tr><th>Dimension</th><th>How many?</th><th>Which ones?</th></tr></thead><tbody><tr><td>\\(3\\)</td><td>\\(5\\)</td><td>The five Platonic solids</td></tr><tr><td>\\(4\\)</td><td>\\(6\\)</td><td>The simplex, tesseract, and \\(16\\)-cell; also the \\(24\\)-cell, \\(120\\)-cell, and \\(600\\)-cell</td></tr><tr><td>\\(n\\geq5\\)</td><td>\\(3\\)</td><td>The \\(n\\)-simplex, \\(n\\)-cube, and \\(n\\)-dimensional cross-polytope</td></tr></tbody></table></div>\n<p>In four dimensions the bounding solids are three-dimensional <em>cells</em>: the tesseract has eight cubical cells, while the \\(24\\)-cell has twenty-four octahedral cells. More dimensions do not simply mean more regular shapes.</p>\n<div class=\"definition\"><span class=\"definition-label\">WHAT REGULAR MEANS</span><p>A convex polytope is the convex hull of finitely many points. A <em>flag</em> is a nested choice of one face of each dimension: a vertex inside an edge inside a two-dimensional face, and so on. A polytope is regular if its Euclidean symmetries can carry any flag to any other.</p></div>\n<p>Equal edge lengths alone do not guarantee regularity. We need to understand the whole pattern of faces and symmetries. We will take the classification as a guide while learning the tools that make such questions precise.</p>\n<p class=\"reading-source\">Starting points: <a href=\"https://mathcs.clarku.edu/~djoyce/elements/bookXIII/bookXIII.html\" target=\"_blank\" rel=\"noopener\">Euclid, Book XIII</a>; <a href=\"https://math.ucr.edu/home/baez/platonic_lowtech.html\" target=\"_blank\" rel=\"noopener\">John Baez’s dimensional tour</a>. Coxeter describes <em>Regular Polytopes</em> as a sequel to Euclid in <a href=\"https://mathshistory.st-andrews.ac.uk/Extras/Coxeter_prefaces/\" target=\"_blank\" rel=\"noopener\">his preface</a>.</p>",
          "demo": "polytopes"
        },
        {
          "title": "A picture suggests. Coordinates let us check.",
          "body": "<p>The side example shows shadows of three regular four-dimensional polytopes. In the original space each has equal-length edges. Their images can have different lengths, overlap, or cross. A drawing does not preserve every geometric fact.</p><p>For the tesseract, a complete vertex list fits into one rule:</p>\\[\\{(\\varepsilon_1,\\varepsilon_2,\\varepsilon_3,\\varepsilon_4):\\varepsilon_i\\in\\{-1,1\\}\\}.\\]\n<p>There are \\(2^4=16\\) vertices. Two are joined by an edge exactly when one coordinate changes sign, so every edge has length \\(2\\). Each vertex meets four edges, giving \\(16\\cdot4/2=32\\) edges altogether.</p>\n<p>We have established facts in four dimensions without relying on a four-dimensional picture. Vectors will describe displacements and measure distances. Matrices will describe symmetries and projections. We begin by recovering those tools in familiar Euclidean space, then use them where spatial intuition is incomplete.</p>\n<p class=\"question\">When a rotation makes two projected vertices coincide, have the original vertices collided?</p>",
          "connection": "The vertices of a cube are binary strings; edges join strings differing in one bit. The same cube is a graph."
        },
        {
          "title": "A point is a place. A vector is a displacement.",
          "body": "\n            <p>Two points determine a displacement. Record it as a row vector, such as \\(u=[1,2,3]\\): one unit in the first coordinate direction, two in the second, three in the third. Add rows entry by entry and scale all their entries together. For now, these concrete rows are our working vectors. The same displacement can start at many different points. This distinction lets us separate a direction from the location of a line or plane.</p>\n            <div class=\"definition\"><span class=\"definition-label\">DEFINITION · LINE AND AFFINE PLANE</span><p>A line through a point \\(p\\), in a nonzero direction \\(u\\), is</p>\\[\\{p+tu:t\\in\\mathbb R\\}.\\]<p>An affine plane through \\(p\\), with independent directions \\(u,v\\), is</p>\\[\\{p+su+tv:s,t\\in\\mathbb R\\}.\\]</div>\n            <p>A plane through the origin is also a linear subspace. Moving the plane changes its location while preserving its directions.</p>\n            <div class=\"observation\"><span class=\"observation-label\">A PICTURE CAN HIDE AN INTERSECTION</span><p>Two lines in space can be neither parallel nor intersecting. Such lines are <em>skew</em>. Their shadows may cross even though the original lines never meet.</p></div>\n            <p class=\"question\">When two lines cross on the screen, what additional information would convince you that they meet in space?</p>",
          "demo": "space"
        },
        {
          "title": "Coordinates make geometry calculable.",
          "body": "\n<p>Begin in an orthonormal frame: the coordinate directions are perpendicular and have unit length. Work directly with row vectors and the matrices we make from them.</p>\n<div class=\"definition\"><span class=\"definition-label\">ROW VECTORS AND MATRICES</span>\n\\[x=[1,2,3],\\qquad [x]=[[1,2,3]].\\]\n<p>The row vector \\(x\\) is a list of three numbers. The matrix \\([x]\\) has that list as its one row. Its transpose \\([x]^{\\mathsf T}=[[1],[2],[3]]\\) has three rows and one column. Square brackets let us keep the list separate from the matrix used in a multiplication.</p></div>\n<div class=\"definition\"><span class=\"definition-label\">DEFINITION · EUCLIDEAN DOT PRODUCT</span>\n<p>For rows \\(x=[x_1,x_2,x_3]\\) and \\(y=[y_1,y_2,y_3]\\),</p>\n\\[x\\cdot y=x_1y_1+x_2y_2+x_3y_3.\\]\n\\[x\\cdot y=[x][y]^{\\mathsf T}.\\]\n<p>We identify a one-by-one matrix with its scalar entry. Length is \\(\\|x\\|=\\sqrt{x\\cdot x}\\). For nonzero rows,</p>\n\\[\\cos\\theta=\\frac{x\\cdot y}{\\|x\\|\\,\\|y\\|}.\\]</div>\n<p>Perpendicular rows have zero dot product. We will use this calculation to find nearest points, split displacements into components, and construct reflections. In higher dimensions the same rule simply has more terms.</p>\n<p>Later, <a href=\"#coordinates\">different descriptions of the same plane</a> will force us to distinguish a vector from its coordinate row. First we need experience calculating with the rows themselves.</p>\n",
          "note": "The chapter develops two complementary habits: inspect a picture, then identify the geometric claim that the algebra must verify.<br><br><strong>The same idea in function spaces.</strong> A function can be thought of as a list of its values, one for each input. Adding functions and multiplying them by numbers work just as they do for ordinary coordinate vectors."
        }
      ]
    },
    {
      "id": "projections",
      "part": "I",
      "number": "02",
      "short": "Projections",
      "title": "Keep one component.<br>Lose another.",
      "subtitle": "Orthogonal projection turns perpendicular decomposition into a map—and a nearest-point problem into an algebraic formula.",
      "concepts": [
        "Orthogonal decomposition",
        "Nearest points",
        "Compositions"
      ],
      "intro": "A shadow retains some information and discards the rest. An orthogonal projection does this in a particularly useful way: the discarded displacement is perpendicular to the space we keep.",
      "sections": [
        {
          "anchor": "projection-residual",
          "title": "The nearest point has a perpendicular residual.",
          "body": "\n            <div class=\"definition\"><span class=\"definition-label\">DEFINITION · ORTHOGONAL PROJECTION</span><p>For a linear subspace \\(W\\subseteq\\mathbb R^n\\), the orthogonal projection of \\(v\\) onto \\(W\\) is the unique vector \\(v.\\mathcal P\\in W\\) for which</p>\\[v-v.\\mathcal P\\perp W.\\]<p>Thus \\(v=v.\\mathcal P+(v-v.\\mathcal P)\\) is a decomposition into perpendicular components.</p></div>\n            <div data-demo=\"projection\" class=\"inline-animation\"></div><p>If \\(w\\in W\\), the Pythagorean theorem gives</p>\\[\\|v-w\\|^2=\\|v-v.\\mathcal P\\|^2+\\|v.\\mathcal P-w\\|^2.\\]\n            <p>The nearest point is therefore \\(v.\\mathcal P\\). For a line spanned by a nonzero vector \\(u\\),</p>\\[v.\\mathcal P=\\frac{v\\cdot u}{u\\cdot u}\\,u.\\]\n            <p>Projecting again changes nothing: \\(\\mathcal P^2=\\mathcal P\\). Every vector already in \\(W\\) is fixed; every vector in \\(W^\\perp\\) disappears.</p>",
          "note": "<strong>Example: Fourier series.</strong> A periodic function can be decomposed into sine and cosine components. These are orthogonal components in a space of functions, just as the components of a geometric vector are perpendicular. We will calculate them once we have defined the inner product for functions."
        },
        {
          "title": "Two projections bring new surprises.",
          "body": "\n            <p>An oblique projection also keeps the target subspace fixed, but removes components along a different complementary subspace. Its image alone does not determine the map.</p>\n            <div class=\"observation\"><span class=\"observation-label\">COMPOSITION IS NOT INNOCENT</span><p>Two orthogonal projections need not commute, and their composition need not be a projection. The second projection can undo part of what the first one accomplished.</p></div>\n            <p>For orthogonal projections \\(\\mathcal P,\\mathcal Q\\), commutativity is exactly the condition that makes \\(\\mathcal P\\mathcal Q\\) the orthogonal projection onto the intersection of their images.</p>\n            <p>The side example compares successive projections onto two lines. Follow the intermediate point as well as the final one.</p>\n            <p class=\"question\">Why does projecting twice onto the same line differ from projecting successively onto two different lines?</p>",
          "demo": "projection-composition",
          "connection": "Differentiation and multiplication by \\(x\\) do not commute: \\((xf)'=xf'+f\\)."
        }
      ]
    },
    {
      "id": "reflections",
      "part": "I",
      "number": "03",
      "short": "Reflections and rotations",
      "title": "Geometry through<br>its transformations.",
      "subtitle": "Reflect a vector by reversing its perpendicular component. Compose reflections to discover rotations and the importance of order.",
      "concepts": [
        "Fixed subspaces",
        "Reflections",
        "Order of composition"
      ],
      "intro": "Projection gives us a way to take a vector apart. Reflection puts the same components back together with one sign reversed.",
      "sections": [
        {
          "title": "A reflection is a signed decomposition.",
          "body": "\n            <div class=\"definition\"><span class=\"definition-label\">DEFINITION · REFLECTION ACROSS A SUBSPACE</span><p>If \\(\\mathcal P\\) is orthogonal projection onto a linear subspace \\(W\\), reflection across \\(W\\) is</p>\\[v.\\mathcal R=v.\\mathcal P-v.(\\mathrm{id}-\\mathcal P)=v.(2\\mathcal P-\\mathrm{id}).\\]</div>\n            <p>The map fixes \\(W\\) pointwise and reverses \\(W^\\perp\\). Reflecting twice gives \\(\\mathcal R^2=\\mathrm{id}\\), and reflection preserves lengths and angles.</p>\n            <p>For a plane through the origin with a unit normal \\(n\\), the formula becomes</p>\\[v.\\mathcal R=v-2(v\\cdot n)n.\\]\n            <div class=\"observation\"><span class=\"observation-label\">THE FIXED SET MATTERS</span><p>Reflection across a plane in three dimensions fixes an entire plane. The map \\(v\\mapsto-v\\) fixes only the origin. Both reverse some directions, but they are different geometric operations.</p></div>",
          "note": "For an affine plane, first translate it through the origin, apply the linear reflection, and translate back. A reflection across an affine plane need not be a linear map.<br><br><strong>The same idea in function spaces.</strong> Reflect a function by replacing \\(x\\) with \\(-x\\). Its even part is unchanged and its odd part changes sign. Every function on a symmetric interval splits into these two parts, just as a vector splits into the two components of a reflection."
        },
        {
          "title": "Two reflections make a rotation.",
          "body": "\n            <p>In a plane, reflect first across a line at angle \\(\\alpha\\), then across a line at angle \\(\\beta\\), with both lines passing through the origin. The result is rotation by</p>\\[2(\\beta-\\alpha).\\]\n            <p>Reversing the order reverses the rotation. In three dimensions, reflecting across two intersecting planes produces a rotation about their intersection line.</p>\n            <p>Changing the angle between the reflecting lines changes the rotation continuously. Composition turns two simple operations into a family of new ones.</p>\n            <p class=\"question\">What happens when the two reflecting planes are parallel and distinct?</p>",
          "demo": "reflection",
          "connection": "The sine and cosine addition formulas are the entries of a product of two rotation matrices."
        }
      ]
    },
    {
      "id": "higher-dimensions",
      "part": "I",
      "number": "04",
      "short": "Beyond three dimensions",
      "title": "When a picture<br>is no longer enough.",
      "subtitle": "Keep the algebraic tools. Reconsider the habits that depend on living in three dimensions.",
      "concepts": [
        "Dimension",
        "Sections and shadows",
        "Orthogonal complements"
      ],
      "intro": "The regular polytopes gave us a reason to enter four dimensions. We now ask what dimension counts, how a ball fits inside a cube, and why rotation can lose its familiar fixed axis. Coordinates let us separate these facts from their shadows.",
      "sections": [
        {
          "title": "Dimension counts independent directions.",
          "body": "\n            <div class=\"definition\"><span class=\"definition-label\">DEFINITION · SPAN AND INDEPENDENCE</span><p>The span of \\(u_1,\\ldots,u_k\\) consists of all linear combinations</p>\\[c_1u_1+\\cdots+c_ku_k.\\]<p>The vectors are independent if</p>\\[\\sum_i c_i u_i=0\\quad\\Longrightarrow\\quad c_i=0\\text{ for every }i.\\]<p>A basis is an independent spanning family. Its size is the dimension.</p></div>\n            <p>In \\(\\mathbb R^4\\), the coordinate planes spanned by \\(e_1,e_2\\) and by \\(e_3,e_4\\) intersect only at the origin. Each is the other's orthogonal complement.</p>\n            <p>More generally, \\(\\dim W+\\dim W^\\perp=n\\) in \\(\\mathbb R^n\\). A plane in four dimensions has a plane of perpendicular directions.</p>",
          "note": "<strong>Example: polynomials.</strong> Polynomials of degree at most \\(n\\) form a space of dimension \\(n+1\\). But the space of all polynomials is infinite-dimensional: \\(1,x,x^2,\\ldots\\) is an infinite linearly independent family. No fixed finite list of coefficients can describe every polynomial."
        },
        {
          "title": "A ball can touch every facet and occupy almost none of the cube.",
          "body": "<p>Place the unit ball inside the cube of side length \\(2\\):</p>\\[B^n=\\{x\\in\\mathbb R^n:x_1^2+\\cdots+x_n^2\\leq1\\},\\qquad C^n=[-1,1]^n.\\]\n<p>Its boundary is the sphere \\(S^{n-1}\\). Thus the ball in \\(n\\)-dimensional space has an \\((n-1)\\)-dimensional boundary; this keeps the dimension in our notation unambiguous.</p>\n<p>The ball touches every facet of the cube at its center. A facet is a face of codimension one. Yet a corner is distance \\(\\sqrt n\\) from the origin, while every boundary point of the ball is distance \\(1\\). As dimension grows, the corners move farther away.</p>\n\\[\\frac{\\operatorname{vol}_n(B^n)}{\\operatorname{vol}_n(C^n)}=\\frac{\\pi^{n/2}}{2^n\\Gamma(n/2+1)}\\longrightarrow0.\\]\n<p>Here \\(\\Gamma\\) extends the factorial: \\(\\Gamma(k+1)=k!\\). The side calculation uses the equivalent recurrence \\(V_n=(2\\pi/n)V_{n-2}\\), with \\(V_0=1\\) and \\(V_1=2\\), so no special-function machinery is needed to explore the numbers.</p>\n<div class=\"observation\"><span class=\"observation-label\">THE SAME SLICE CAN HIDE A DIFFERENT VOLUME</span><p>Every central coordinate-plane slice is the same disk inside the same square. That unchanged picture does not show how the fraction of the total volume changes. A point chosen uniformly in the cube has probability equal to the displayed volume fraction of lying inside the ball.</p></div>\n<p class=\"question\">Is touching every facet a good guide to how much of a high-dimensional cube a ball fills?</p>",
          "demo": "ball-cube"
        },
        {
          "title": "Rotation no longer requires a fixed axis.",
          "body": "\n            <p>Rotate simultaneously in the two coordinate planes:</p>\\[R=\\begin{pmatrix}R_\\alpha&0\\\\0&R_\\beta\\end{pmatrix},\\qquad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}.\\]\n            <p>If neither angle is a multiple of \\(2\\pi\\), this transformation fixes no nonzero vector. The familiar fixed axis of a three-dimensional rotation is not a universal feature of rotation.</p>\n            <div class=\"observation\"><span class=\"observation-label\">SECTION AND PROJECTION ANSWER DIFFERENT QUESTIONS</span><p>A section asks which points lie in a chosen slice. A projection records the image of every point. Apparent crossings in a shadow do not establish intersections in the original space.</p></div><p>The tesseract lets us explore independent rotations while keeping the object separate from its displayed image.</p><p>A simple rotation has one angle zero and fixes the other coordinate plane pointwise. A double rotation with both angles nonzero modulo \\(2\\pi\\) fixes only the origin. When the two angles agree, this example is <em>isoclinic</em>: every nonzero vector makes the same angle with its image (taking the angle in \\([0,\\pi]\\)).</p><p>Try the presets: one rotating plane, two independent planes, and equal turns. The displayed wireframe is always a projection of the same tesseract.</p>",
          "note": "A three-dimensional or two-dimensional display can provide evidence about a four-dimensional object. Coordinate calculations establish which claims that evidence supports.",
          "demo": "four-d",
          "connection": "Translation \\(f(x)\\mapsto f(x+h)\\) rotates each sine–cosine plane through an angle of magnitude \\(nh\\)."
        }
      ]
    },
    {
      "id": "coordinates",
      "part": "I",
      "number": "05",
      "short": "Coordinates and the Gram matrix",
      "title": "Coordinates change.<br>Geometry remains.",
      "subtitle": "Start with rows and matrix products. Describe a plane in two different ways, then separate the vector from its coordinates and the transformation from its matrix.",
      "concepts": [
        "Rows and matrices",
        "Two descriptions of a plane",
        "Coordinate maps",
        "Gram matrix",
        "Projections"
      ],
      "intro": "Rows and matrices have already helped us calculate projections, reflections, and rotations. We now meet a difficulty: the same geometric vector can have a three-number description, a two-number description, and several different two-number descriptions. Working through those calculations will give abstract vectors a concrete purpose.",
      "sections": [
        {
          "title": "Calculate with rows and matrices first.",
          "body": "\n<p>Our working objects are still lists of numbers and rectangular arrays. For example, \\(x=[1,2,3]\\) is a row vector, while \\([x]=[[1,2,3]]\\) is the one-row matrix used in matrix multiplication. If \\(y=[4,5,6]\\), stacking the rows gives</p>\n\\[D=[x,y]=[[1,2,3],[4,5,6]].\\]\n<p>A matrix can produce a new row from an old one. The toggle presents the same calculation with transposed input and output matrices. Give the input and output their active matrix representations:</p>\n\\[X=[x]^{\\mathsf T},\\qquad Y=[y]^{\\mathsf T}.\\]\n\\[Y=AX.\\]\n<p><span data-row-copy=\"Here A has one row per input component and one column per output component; the input multiplies it on the right.\" data-column-copy=\"Here A has one column per input component and one row per output component; it multiplies the input on the left.\"></span> A rectangular matrix can change the number of components.</p>\n<p>Apply a second matrix, calling the final output \\(Z\\):</p>\n\\[Z=BY=BAX.\\]\n<p><span data-row-copy=\"Read the product from left to right: first A, then B.\" data-column-copy=\"The rightmost matrix acts first: first A, then B.\"></span> Before asking what the numbers represent, learn to check dimensions and compute the resulting entries.</p>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n<p>The rows \\([1,2,-3]\\) and \\([2,-1,-1]\\) lie in the plane</p>\n\\[x+y+z=0.\\]\n<p>Their sum \\([3,1,-4]\\) stays in it, as does every real multiple of either row. This is a concrete collection of rows closed under our two basic operations.</p>\n<p>Try writing every row in the plane as</p>\n\\[[s,t,-s-t].\\]\n<p>Two entries determine the third. The plane has room for two independent directions, despite the three entries in each ambient row.</p>\n"
            }
          ],
          "openExample": 0,
          "connection": "<strong>Polynomial differentiation.</strong> The map \\(a+bx+cx^2\\mapsto b+2cx\\) has a rectangular matrix: it sends three coefficients to two."
        },
        {
          "title": "A matrix product is still a row meeting a column.",
          "body": "\n<p>The toggle transposes the matrices representing the same transformations. Both modes use ordinary row-by-column multiplication, with row-first indexing. The list \\(x\\) stays a row list; its representing matrix can be \\([x]\\) or \\([x]^{\\mathsf T}\\).</p>\n\\[\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}x_1\\\\x_2\\end{pmatrix}=\\begin{pmatrix}ax_1+bx_2\\\\cx_1+dx_2\\end{pmatrix}.\\]\n<p>The displayed input and output are matrices, with one row or one column. Each scalar entry of a product is</p>\n\\[(BA)_{m,n}=\\sum_k B_{m,k}A_{k,n}.\\]\n\\[A\\in\\mathbb R^{k\\times n},\\qquad B\\in\\mathbb R^{m\\times k}.\\]\n<p>Associativity and the reversal rules retain their familiar forms:</p>\n\\[(AB)C=A(BC),\\qquad (AB)^{\\mathsf T}=B^{\\mathsf T}A^{\\mathsf T}.\\]\n\\[(AB)^{-1}=B^{-1}A^{-1}.\\]\n<p>The inverse formula assumes both factors are square and invertible. The animation follows individual entries as rectangular matrices transpose.</p>\n",
          "demo": "matrix-product",
          "connection": "The chain rule in multivariable calculus is multiplication of derivative matrices."
        },
        {
          "title": "Describe the same plane with two or three numbers.",
          "body": "\n<p>Every row in the plane \\(z_1+z_2+z_3=0\\) can be written \\(z=[s,t,-s-t]\\). Set \\(x=[s,t]\\). The following matrix reconstructs the three-component row:</p>\n\\[A=\\begin{pmatrix}1&0\\\\0&1\\\\-1&-1\\end{pmatrix}.\\]\n\\[[z]^{\\mathsf T}=A[x]^{\\mathsf T}.\\]\n<p>For example, \\(x=[1,2]\\) reconstructs \\(z=[1,2,-3]\\). Every plane row has one and only one such two-component description. The two rows have different numbers of entries, but describe the same displacement.</p>\n<p>There is another useful pair of directions:</p>\n\\[[1,-1,0],\\qquad [1,1,-2].\\]\n<p>Write the same displacement as a combination of these rows. Comparing its three ambient entries gives the new coordinate list</p>\n\\[y=\\left[\\frac{s-t}{2},\\frac{s+t}{2}\\right].\\]\n<p>Thus \\([1,2,-3]\\) has the old two-component description \\([1,2]\\) and the new description \\([-1/2,3/2]\\). Reconstruct it from either pair of directions and check that the three ambient entries agree.</p>\n<div class=\"observation\"><span class=\"observation-label\">THE LENGTH MUST SURVIVE A CHANGE OF DESCRIPTION</span>\n<p>The squared geometric length is \\(14\\). Squaring and adding the old two entries gives \\(5\\); doing the same with the new two gives \\(5/2\\). Neither coordinate row uses unit perpendicular directions throughout. The Gram matrix will supply the correct measurement.</p></div>\n<p class=\"question\">Which calculations depend on the chosen coordinates, and which statements describe the displacement itself?</p>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n<p>Two reconstruction recipes, one plane:</p>\n\\[s[1,0,-1]+t[0,1,-1],\\]\n\\[\\frac{s-t}{2}[1,-1,0]+\\frac{s+t}{2}[1,1,-2].\\]\n<p>Both yield \\([s,t,-s-t]\\). The first pair of directions is oblique; the second pair is perpendicular, with squared lengths \\(2\\) and \\(6\\).</p>\n<p>Using the second pair, the squared length of \\([1,2,-3]\\) is</p>\n\\[2(-1/2)^2+6(3/2)^2=14.\\]\n"
            },
            {
              "title": "The sphere and its tangent plane",
              "body": "\n<img class=\"sphere-tangent-diagram\" src=\"assets/sphere-tangent.svg\" width=\"340\" height=\"270\" alt=\"A sphere with a tangent plane at a point, its outward normal, and an ambient direction decomposed into tangent and normal components.\">\n<p>On the unit sphere, choose</p>\n\\[p=\\frac1{\\sqrt3}[1,1,1].\\]\n<p>A tangent direction \\([a,b,c]\\) is perpendicular to the radius, so \\(a+b+c=0\\). These directions form exactly the plane we just calculated with.</p>\n<p>The plane drawn touching the sphere is \\(p+T_pS^2\\). Its displacement vectors form \\(T_pS^2\\), the parallel plane through the origin. Both descriptions of a direction still work here.</p>\n"
            }
          ],
          "openExample": 0,
          "connection": "<strong>Functions on the same plane.</strong> On \\(x+y+z=0\\), the coordinate functions \\(x,y,z\\) span a two-dimensional space, while the six quadratic monomials span only three dimensions. Restricting polynomials from space to this plane is itself a linear map.<br><a href=\"#operators\">More examples of operators on functions.</a>"
        },
        {
          "title": "Name the vector that survives a coordinate change.",
          "body": "\n<p>We have three rows describing the same displacement: \\([1,2,-3]\\), \\([1,2]\\), and \\([-1/2,3/2]\\). They cannot literally be the same list. Introduce \\(v\\) to name the vector that these different rows describe.</p>\n<div class=\"definition\"><span class=\"definition-label\">VECTOR AND COORDINATE MAP</span>\n<p>A coordinate map \\(c:V\\to\\mathbb R^n\\) is a linear bijection: it assigns a unique coordinate row to each vector and respects addition and scaling. Write</p>\n\\[x=v.c.\\]\n<p>The period means “apply the function on the right.” With another coordinate map \\(d\\), write \\(y=v.d\\). The lists \\(x,y\\) can differ while \\(v\\) stays the same.</p></div>\n<p>This distinction takes practice. The row \\(x\\) remains a useful concrete vector in its own right; it also serves as the coordinate description of \\(v\\). The notation tells us which role it is playing.</p>\n<p>Make the same distinction for transformations. Write \\(L\\) for a linear map and \\(A\\) for its matrix in the chosen input and output coordinates. If \\(c\\) describes inputs and \\(d\\) outputs,</p>\n\\[[v.L.d]^{\\mathsf T}=A[v.c]^{\\mathsf T}.\\]\n<p>The expression \\(v.L\\) applies the transformation to the vector. The matrix equation calculates its coordinates. For a second transformation \\(K\\), with output coordinates supplied by \\(e\\),</p>\n\\[(v.L).K=v.(LK).\\]\n\\[[v.L.K.e]^{\\mathsf T}=BA[v.c]^{\\mathsf T}.\\]\n<p><span data-row-copy=\"The matrices appear in the order the transformations act.\" data-column-copy=\"The rightmost matrix acts first.\"></span> The abstract expression \\((v.L).K\\) retains its order in either representation.</p>\n<p class=\"question\">If a vector has coordinate row \\([1,2]\\), what information must be supplied before that row determines its geometric length?</p>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n<p>For the same plane vector \\(v\\), our two coordinate maps give</p>\n\\[v.c=[1,2],\\qquad v.d=[-1/2,3/2].\\]\n<p>Changing the description is not moving the vector. Reconstructing in the ambient space gives \\([1,2,-3]\\) either way.</p>\n<p>Apply a reflection or projection to the plane. Its output is a geometric vector; the matrix calculating it depends on the coordinate maps we choose.</p>\n"
            },
            {
              "title": "The sphere and its tangent plane",
              "body": "\n<p>A tangent vector is a direction at a specified point \\(p\\). We can record it with three constrained ambient entries, or two entries in a tangent frame.</p>\n<p>Move to another point on the sphere: its tangent plane changes. There is no single fixed pair of ambient directions that describes all these planes.</p>\n<p>The notation \\(v\\in T_pS^2\\) keeps the direction and its tangent space in view while we change its coordinates. We can still add and scale tangent vectors at this fixed point.</p>\n<p>Later, \\(\\mathrm dx_p\\) will measure the first ambient component of a tangent direction. This measurement is a covector, distinct from the direction it measures.</p>\n"
            }
          ],
          "openExample": 0,
          "connection": "<strong>Polynomial operators.</strong> In the basis \\(1,x,x^2,\\ldots\\), differentiation, multiplication by \\(x\\), and translation are infinite matrices. <a href=\"#operators\">See their matrices and the restriction map.</a> Taylor coefficients are coordinates in the basis \\(1,x-a,(x-a)^2,\\ldots\\)."
        },
        {
          "title": "The Gram matrix records the coordinate directions’ geometry.",
          "body": "\n<div class=\"definition\"><span class=\"definition-label\">DEFINITION · GRAM MATRIX</span>\n<p>Let \\(u_1,\\ldots,u_k\\) be the directions specified by a coordinate map \\(c\\). Their Gram matrix is</p>\n\\[G_{ij}=u_i\\cdot u_j.\\]\n<p>If \\(x=v.c\\) and \\(y=w.c\\), then \\(v=\\sum_i x_i u_i\\) and \\(w=\\sum_i y_i u_i\\). Introduce matrices for the coordinate lists:</p>\n\\[X=[x]^{\\mathsf T},\\qquad Y=[y]^{\\mathsf T}.\\]\n\\[v\\cdot w=X^{\\mathsf T}GY.\\]\n\\[\\|v\\|^2=X^{\\mathsf T}GX.\\]\n<p>We identify a \\(1\\times1\\) matrix with its sole scalar entry, so these formulas need no extra brackets around the scalar.</p></div>\n<p>With the literal row wrappers, the same pairing can always be written as \\(v\\cdot w=[x]G[y]^{\\mathsf T}\\), in either mode.</p><p>An orthonormal frame gives \\(G=I\\). Orthogonal directions give a diagonal Gram matrix. Independent directions give a positive-definite Gram matrix.</p>\n<p>Let \\(A\\) collect the directions in orthonormal ambient coordinates, as <span data-row-copy=\"rows\" data-column-copy=\"columns\"></span>. Then</p>\n\\[G=A^{\\mathsf T}A.\\]\n<p>Changing the coordinate directions by \\(A'=AS\\) gives \\(G'=S^{\\mathsf T}GS\\). The list \\(x\\) can stay fixed while its geometric realization changes. The side example fixes \\(x=[1,1]\\), tilts the second direction, and shows the resulting length.</p>\n<p class=\"question\">What happens to the determinant of the Gram matrix as two coordinate directions become almost parallel?</p>\n",
          "demo": "gram"
        },
        {
          "title": "Projection coefficients solve a geometric system.",
          "body": "\n<p>Let \\(u_1,\\ldots,u_k\\) be a basis of the target subspace (in particular, they are linearly independent). Write the projected vector as \\(v.\\mathcal P=\\sum_j a_j u_j\\). Perpendicularity of the residual says</p>\n\\[u_i\\cdot\\left(v-\\sum_j a_j u_j\\right)=0.\\]\n<p>The coefficients form a list \\(a\\). The measurements form a list \\(b\\), with \\(b_i=u_i\\cdot v\\). Give each list its matrix representation:</p>\n\\[C=[a]^{\\mathsf T},\\qquad D=[b]^{\\mathsf T}.\\]\n\\[GC=D.\\]\n<div class=\"observation\"><span class=\"observation-label\">INNER PRODUCTS ARE NOT GENERALLY COORDINATES</span>\n<p>Choose directions with ambient lists \\([1,0]\\) and \\([1,1]\\), and let the ambient coordinates of \\(v\\) be \\(x=[1,2]\\). The measurements are \\(b=[1,3]\\), while the reconstruction coefficients are \\(a=[-1,2]\\). Thus \\(v=-u_1+2u_2\\). The Gram matrix connects the two lists:</p></div>\n\\[\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}\\begin{pmatrix}-1\\\\2\\end{pmatrix}=\\begin{pmatrix}1\\\\3\\end{pmatrix}.\\]\n<p>Let \\(A\\) contain the target directions in orthonormal ambient coordinates. If \\(X\\) represents the input list and \\(Y\\) the projected list, synthesis is \\(Y=AC\\). The projection matrix is</p>\n\\[P=A(A^{\\mathsf T}A)^{-1}A^{\\mathsf T}.\\]\n\\[Y=PX=A(A^{\\mathsf T}A)^{-1}A^{\\mathsf T}X.\\]\n<p>First take inner products with the target directions, then correct by the inverse Gram matrix, then reconstruct. When the <span data-row-copy=\"rows\" data-column-copy=\"columns\"></span> of \\(A\\) are orthonormal, the correction disappears. The same equations describe least-squares fitting.</p>\n",
          "note": "Further development: kernel and image, rank–nullity, signed volume, and the distinction between \\(G'=S^{\\mathsf T}GS\\) for a Gram matrix and \\(M'=S^{-1}MS\\) for a linear operator.<br><br><strong>The same idea in function spaces.</strong> The Gram matrix of the functions \\(1,x,x^2\\) on an interval can be formed by integrating their pairwise products. The same projection equations then find the best quadratic approximation to a function in the integral norm."
        }
      ]
    },
    {
      "id": "eigenvectors",
      "part": "I",
      "number": "06",
      "short": "Directions that persist",
      "title": "Find the directions<br>a map preserves.",
      "subtitle": "Eigenvectors identify directions whose behavior under a transformation is especially simple.",
      "concepts": [
        "Eigenvectors",
        "Repeated maps",
        "Spectral theorem"
      ],
      "intro": "A transformation can mix coordinate directions. Occasionally there is a better choice of directions: ones the transformation only scales.",
      "sections": [
        {
          "title": "A preserved direction becomes a scalar equation.",
          "body": "\n            <div class=\"definition\"><span class=\"definition-label\">DEFINITION · EIGENVECTOR AND EIGENVALUE</span><p>A nonzero vector \\(v\\) is an eigenvector of a linear map \\(T\\) if</p>\\[v.T=\\lambda v\\]<p>for some scalar \\(\\lambda\\), its eigenvalue.</p></div>\n            <p>Along an eigenvector, iteration is simple: \\(v.T^m=\\lambda^mv\\). A basis of eigenvectors separates the transformation into independent scalings.</p>\n            <div class=\"observation\"><span class=\"observation-label\">A BASIS OF EIGENVECTORS IS NOT GUARANTEED</span><p>A nontrivial shear has only one line of eigenvectors in the plane. A rotation through an angle other than a multiple of \\(\\pi\\) has no real eigenvectors in the plane.</p></div>\n            <p>The side example compares a stretch, a shear, and a rotation. Move the initial direction and look for a transformed vector on the same line.</p>",
          "demo": "eigenvectors",
          "connection": "Exponentials are eigenvectors of differentiation: \\((e^{\\lambda x})'=\\lambda e^{\\lambda x}\\)."
        },
        {
          "title": "Symmetry supplies an orthogonal basis.",
          "body": "\n            <p>The finite-dimensional spectral theorem is an especially strong conclusion: a real symmetric matrix admits an orthonormal basis of eigenvectors.</p>\\[M=Q\\Lambda Q^{\\mathsf T},\\qquad Q^{\\mathsf T}Q=I.\\]\n            <p>In those coordinates, a symmetric transformation becomes a diagonal scaling. Orthogonal projection and reflection are examples we already understand: their eigenvalues describe which components are kept, removed, or reversed.</p>\n            <p>In the second part, we will study the inner product itself and the geometry it supplies independently of coordinates.</p>",
          "note": "Projection onto a nontrivial proper subspace has eigenvalues \\(0\\) and \\(1\\). Reflection across it has eigenvalues \\(1\\) and \\(-1\\). The eigenspaces are the geometric components already visible in the projection animation.<br><br><strong>Example: Fourier series.</strong> Sine and cosine are eigenvectors of \\(-d^2/dx^2\\), with eigenvalue \\(n^2\\) at frequency \\(n\\). Fourier series diagonalize this operator in a space of periodic functions. <a href=\"#operators\">Optional example: eigenfunctions and modes.</a>"
        }
      ]
    },
    {
      "id": "inner-products",
      "part": "II",
      "number": "07",
      "short": "Inner product spaces",
      "title": "An inner product<br>gives vectors geometry.",
      "subtitle": "Develop the general theory after learning to calculate with rows and matrices. Plane, sphere, and function examples accompany each step.",
      "concepts": [
        "Inner product axioms",
        "Norms and angles",
        "Orthogonality",
        "Gram matrices",
        "Vectors and covectors",
        "Projections",
        "Signed area and wedge products"
      ],
      "intro": "The coordinate chapter separated a vector from its different numerical descriptions. We now ask what structure makes lengths, angles, and projections work in any such space. The definition gathers rules we already know from rows and matrices; the plane and sphere keep the geometry in view.",
      "sections": [
        {
          "title": "Define the structure, independently of coordinates.",
          "body": "\n<p>We have calculated with rows, changed coordinates, and kept track of the same geometric vector through those changes. An inner product supplies a way to measure pairs of vectors independently of their numerical description. In finite dimensions we can always choose coordinates and work with lists of numbers. But not every vector space is finite-dimensional. To treat both cases with the same mathematics, we state the rules for addition and real scaling independently of coordinates, and then add the rules for measurement.</p>\n<div class=\"definition\"><span class=\"definition-label\">DEFINITION · REAL INNER PRODUCT SPACE</span>\n<p>A real inner product space is a set \\(V\\) with vector addition and real scalar multiplication obeying the linear rules below, together with a pairing \\(\\langle\\cdot,\\cdot\\rangle:V\\times V\\to\\mathbb R\\), satisfying the following for all \\(u,v,w\\in V\\) and \\(a,b\\in\\mathbb R\\):</p>\n\\[\\begin{aligned}\n\\langle au+bv,w\\rangle&=a\\langle u,w\\rangle+b\\langle v,w\\rangle,\\\\\n\\langle u,v\\rangle&=\\langle v,u\\rangle,\\\\\n\\langle v,v\\rangle&\\geq0,\\\\\n\\langle v,v\\rangle=0&\\iff v=0.\n\\end{aligned}\\]\n<p>These are linearity in the first argument, symmetry, and positive definiteness. Symmetry also gives linearity in the second argument.</p></div>\n<details><summary>Linear rules for addition and scaling</summary>\n<p>Addition is associative and commutative, has a zero, and gives every vector an additive inverse. For real scalars \\(a,b\\),</p>\n\\[\\begin{aligned}\na(u+v)&=au+av,\\\\\n(a+b)v&=av+bv,\\\\\na(bv)&=(ab)v,\\\\\n1v&=v.\n\\end{aligned}\\]\n</details>\n<p>The ordinary Euclidean dot product satisfies these axioms. The definition retains the structure we have used in geometry without requiring vectors to be arrows or coordinate lists.</p>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n\\[V=\\{[x,y,z]:x+y+z=0\\}.\\]\n<svg class=\"diagram plane-example-diagram\" viewBox=\"0 0 300 170\" role=\"img\" aria-label=\"A plane through the origin, with an oblique coordinate grid and two coordinate direction arrows.\">\n<defs><marker id=\"plane-direction-arrow\" markerWidth=\"7\" markerHeight=\"7\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 6 3 0 6\" fill=\"none\" stroke=\"#436b52\" stroke-width=\"1.4\"/></marker></defs>\n<path d=\"M24 87 135 29 277 84 166 142Z\" fill=\"#e0e8da\" stroke=\"#b4c6ab\"/>\n<g stroke=\"#bdcdb5\" stroke-width=\"1\"><path d=\"M61 68 203 123M98 49 240 104M71 105 182 47M118 124 229 65\"/></g>\n<g stroke=\"#436b52\" stroke-width=\"2\" marker-end=\"url(#plane-direction-arrow)\"><path d=\"M150 85 219 112\"/><path d=\"M150 85 96 113\"/></g><circle cx=\"150\" cy=\"85\" r=\"3\" fill=\"#436b52\"/>\n</svg>\n<p>Use coordinates \\([s,t]\\) for \\([s,t,-s-t]\\). Addition and scaling stay in the plane. It is a two-dimensional space, even though its points have three ambient coordinates.</p>\n<p>The two arrows are the coordinate directions \\([1,0,-1]\\) and \\([0,1,-1]\\). Give the plane the dot product inherited from the surrounding Euclidean space. We will keep this plane beside us as vectors become functions and measurements.</p>\n"
            },
            {
              "title": "The sphere and its tangent plane",
              "body": "\n<img class=\"sphere-tangent-diagram\" src=\"assets/sphere-tangent.svg\" width=\"340\" height=\"270\" alt=\"A sphere, a tangent plane, an outward normal, and an ambient direction projected onto that tangent plane.\">\n<p>At a fixed point \\(p\\) on the unit sphere, tangent directions form a two-dimensional space \\(T_pS^2\\). Add or scale directions in this plane; the result stays tangent at \\(p\\).</p>\n<p>The sphere itself is not a vector space: adding two sphere points usually leaves the sphere. Its tangent space is a vector space.</p>\n\\[p=\\frac1{\\sqrt3}[1,1,1]\\]\n<p>At this point, a tangent row satisfies \\(v_x+v_y+v_z=0\\), recovering our running plane.</p>\n"
            },
            {
              "title": "Functions on an interval",
              "body": "\n<p>Take the real continuous functions on \\([0,\\pi]\\). Add and scale pointwise:</p>\n\\[t.(ah+bk)=a(t.h)+b(t.k).\\]\n<p>Use the pairing</p>\n\\[\\langle h,k\\rangle=\\int_0^\\pi(t.h)(t.k)\\,dt.\\]\n<p>Linearity comes from integration and symmetry from multiplication. A whole function is one vector. This space is infinite-dimensional: it contains the linearly independent functions \\(1,t,t^2,\\ldots\\). No finite family spans it. The vector space rules nevertheless apply to every continuous function, without choosing coordinates.</p>\n"
            }
          ],
          "openExample": 0,
          "connection": "<strong>Example: differential equations.</strong> Solutions of a homogeneous linear differential equation form a vector space. For instance, solutions of \\(f''+f=0\\) are \\(a\\cos x+b\\sin x\\). This is a finite-dimensional subspace of the infinite-dimensional space of smooth functions."
        },
        {
          "title": "Recover length, distance, and angle.",
          "body": "\n<div class=\"definition\"><span class=\"definition-label\">NORM AND DISTANCE</span>\n<p>The norm, or length, of a vector is</p>\n\\[\\|v\\|=\\sqrt{\\langle v,v\\rangle}.\\]\n<p>The distance between two vectors is the length of their difference:</p>\n\\[(u,v).d=\\|u-v\\|.\\]\n</div>\n<p>Positive definiteness makes the zero vector the only vector of zero length. Bilinearity gives \\(\\|av\\|=|a|\\|v\\|\\): scaling a vector scales its length by the absolute value of the scalar.</p>\n<p>The Cauchy–Schwarz inequality gives the bound that makes angle possible:</p>\n\\[|\\langle u,v\\rangle|\\leq\\|u\\|\\,\\|v\\|.\\]\n<p>For \\(v\\ne0\\), expand the nonnegative squared length of \\(u-tv\\) and choose \\(t=\\langle u,v\\rangle/\\|v\\|^2\\) to obtain this inequality. For nonzero \\(u,v\\), define their angle in \\([0,\\pi]\\) by</p>\n\\[\\cos\\theta=\\frac{\\langle u,v\\rangle}{\\|u\\|\\,\\|v\\|}.\\]\n<p>The same inequality gives the triangle inequality \\(\\|u+v\\|\\leq\\|u\\|+\\|v\\|\\). Length and distance retain the familiar geometric rules.</p>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n<p>A vector with coordinate list \\([a,b]\\) is the displacement \\([a,b,-a-b]\\). Its squared length is</p>\n\\[\\|v\\|^2=a^2+b^2+(a+b)^2.\\]\n<p>This is positive for every nonzero list. Each coordinate direction has length \\(\\sqrt2\\), and their inner product is \\(1\\). Their angle is therefore \\(\\pi/3\\).</p>\n<p>The list \\([1,1]\\) describes \\([1,1,-2]\\), whose length is \\(\\sqrt6\\). Squaring and adding just the two coordinate entries would miss the geometry.</p>\n"
            },
            {
              "title": "The sphere and its tangent plane",
              "body": "\n<p>A tangent direction inherits length from the surrounding Euclidean space. At \\(p=[1,1,1]/\\sqrt3\\), coordinates \\([a,b]\\) describe the tangent displacement \\([a,b,-a-b]\\), so</p>\n\\[\\|v\\|^2=a^2+b^2+(a+b)^2.\\]\n<p>This is the length of a tangent vector. The distance between two points along the sphere’s surface is a different question; it is not the length of their chord.</p>\n"
            },
            {
              "title": "Functions on an interval",
              "body": "\n\\[\\|h\\|^2=\\int_0^\\pi(t.h)^2\\,dt.\\]\n<p>The square cannot cancel itself. A continuous function that is nonzero somewhere has a positive integral of its square, so this pairing is positive definite.</p>\n<p>The zero vector is the function that vanishes everywhere, rather than a function that merely vanishes at some points.</p>\n<p>For \\(f=\\sin\\) and \\(g=\\cos\\),</p>\n\\[\\|f\\|^2=\\|g\\|^2=\\frac\\pi2.\\]\n"
            }
          ],
          "openExample": 0
        },
        {
          "title": "Orthogonality gives perpendicular decomposition.",
          "body": "\n<div class=\"definition\"><span class=\"definition-label\">ORTHOGONAL VECTORS</span>\n<p>Two vectors are orthogonal when</p>\n\\[u\\perp v\\quad\\Longleftrightarrow\\quad\\langle u,v\\rangle=0.\\]\n</div>\n<p>This condition can be checked without a drawing. Expanding a squared length gives</p>\n\\[\\|u+v\\|^2=\\|u\\|^2+2\\langle u,v\\rangle+\\|v\\|^2.\\]\n<p>Thus orthogonality is exactly what makes the Pythagorean identity hold:</p>\n\\[u\\perp v\\quad\\Longleftrightarrow\\quad\\|u+v\\|^2=\\|u\\|^2+\\|v\\|^2.\\]\n<p>A family \\(e_1,\\ldots,e_k\\) is orthonormal when its vectors are pairwise orthogonal and each has length one. Equivalently, \\(\\langle e_i,e_j\\rangle=\\delta_{ij}\\), where \\(\\delta_{ij}\\) is one for equal indices and zero otherwise.</p>\n<p>Orthogonal components contribute independently to squared length. That fact will let us reconstruct a vector from measurements and find its nearest point in a subspace.</p>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n<p>In the plane \\(x+y+z=0\\), consider the vectors with coordinate lists \\([1,-1]\\) and \\([1,1]\\). Their ambient displacements are</p>\n\\[[1,-1,0],\\qquad [1,1,-2].\\]\n<p>Their inner product is zero. Their squared lengths are \\(2\\) and \\(6\\); their sum is \\([2,0,-2]\\), of squared length \\(8\\).</p>\n\\[8=2+6.\\]\n<p>The original coordinate directions were oblique, but these two combinations are perpendicular. Orthogonality belongs to the vectors and metric, not to the appearance of their coordinate lists.</p>\n"
            },
            {
              "title": "The sphere and its tangent plane",
              "body": "\n<p>Project the ambient coordinate directions onto the tangent plane at \\(p=[1,1,1]/\\sqrt3\\). The first two projected directions are</p>\n\\[\\left[\\frac23,-\\frac13,-\\frac13\\right],\\]\n\\[\\left[-\\frac13,\\frac23,-\\frac13\\right].\\]\n<p>Their inner product is \\(-1/3\\), so they are not perpendicular. Perpendicular ambient axes need not stay perpendicular after projection onto an oblique plane.</p>\n"
            },
            {
              "title": "Functions on an interval",
              "demo": "function-inner-product"
            }
          ],
          "openExample": 2,
          "connection": "On \\([-1,1]\\), \\(1,x,x^2-1/3\\) are perpendicular for the integral inner product: the first Legendre polynomials, up to scaling."
        },
        {
          "title": "A Gram matrix expresses the geometry in coordinates.",
          "body": "\n<p>When \\(V\\) is finite-dimensional, choose a coordinate map \\(c:V\\to\\mathbb R^n\\). Let \\(u_1,\\ldots,u_n\\) be its coordinate directions, so that \\(x=v.c\\) means \\(v=\\sum_i x_i u_i\\).</p>\n<div class=\"definition\"><span class=\"definition-label\">GRAM MATRIX</span>\n\\[G_{ij}=\\langle u_i,u_j\\rangle.\\]\n<p>For coordinate lists \\(x=v.c\\) and \\(y=w.c\\),</p>\n\\[\\langle v,w\\rangle=[x]G[y]^{\\mathsf T},\\]\n\\[\\|v\\|^2=[x]G[x]^{\\mathsf T}.\\]\n</div>\n<p>Here \\([x]\\) is the literal one-row matrix made from \\(x\\). These identities use that fixed row wrapper in either toggle mode. The abstract vector, its coordinate list, and its matrix remain distinct.</p>\n<p>These entries are also called the metric components: \\(g_{ij}=G_{ij}\\). The Gram matrix is symmetric and positive definite. Orthonormal coordinate directions give \\(G=I\\); other coordinate directions require the Gram matrix to recover the same geometric measurements.</p>\n<p>We can also choose a different inner product on the same space. In two coordinates, for example, the positive-definite matrix \\(H=\\operatorname{diag}(1,4)\\) gives</p>\n\\[\\langle v,w\\rangle_H=x_1y_1+4x_2y_2.\\]\n<p>Its vectors of unit length satisfy \\(x_1^2+4x_2^2=1\\), an ellipse in these coordinates. The inner product is part of the geometric structure, beyond addition and scaling alone.</p>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n<p>Pair the two coordinate directions in the ambient space:</p>\n\\[G=\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}.\\]\n<p>If \\(v.c=[a,b]\\) and \\(w.c=[r,q]\\), then</p>\n\\[\\langle v,w\\rangle=2ar+aq+br+2bq.\\]\n<p>This is exactly the dot product of \\([a,b,-a-b]\\) with \\([r,q,-r-q]\\). The off-diagonal entries record that our two coordinate directions are not perpendicular.</p>\n<p>The unit circle of the plane has coordinate equation</p>\n\\[2a^2+2ab+2b^2=1.\\]\n<p>Its coordinate picture is an ellipse; its geometry in the plane is still a circle.</p>\n"
            },
            {
              "title": "The sphere and its tangent plane",
              "body": "\n<p>At \\(p=[1,1,1]/\\sqrt3\\), choose tangent coordinate directions \\([1,0,-1]\\) and \\([0,1,-1]\\). Their Gram matrix is still</p>\n\\[G=\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}.\\]\n<p>Using the perpendicular directions \\([1,-1,0]\\) and \\([1,1,-2]\\) instead gives</p>\n\\[H=\\begin{bmatrix}2&0\\\\0&6\\end{bmatrix}.\\]\n<p>The metric on the tangent plane has not changed. Its matrix has, because the coordinate directions have changed.</p>\n"
            },
            {
              "title": "Functions on an interval",
              "body": "\n<p>Let \\(f=\\sin\\), \\(g=\\cos\\), and \\(E=\\operatorname{span}\\{f,g\\}\\) on \\([0,\\pi]\\). Give this function plane coordinates</p>\n\\[(af+bg).\\kappa=[a,b].\\]\n<p>The two functions are orthogonal, each of squared length \\(\\pi/2\\). Thus</p>\n\\[G_E=\\frac\\pi2 I_2.\\]\n\\[\\|af+bg\\|^2=\\frac\\pi2(a^2+b^2).\\]\n<p>The directions are independent: evaluate a zero combination at \\(0\\) and at \\(\\pi/2\\). This example is finite-dimensional even though the space of all continuous functions is not.</p>\n"
            }
          ],
          "openExample": 0
        },
        {
          "title": "An inner product turns a vector into a covector.",
          "body": "\n<p>Start with a familiar calculation: a row matrix multiplied by a column gives one scalar. If we keep the column fixed and vary the row, this is a linear measurement. For example,</p>\\[\\begin{bmatrix}r&q\\end{bmatrix}\\begin{bmatrix}4\\\\5\\end{bmatrix}=4r+5q.\\]<p>Now keep that measurement while changing coordinates, just as we kept the vector while changing its row. The resulting coordinate-independent object is a <em>covector</em>: a linear, real-valued measurement of vectors. The dual space \\(V^*\\) consists of all these measurements. A change of coordinates changes the representing column too: it must preserve the scalar measured from each vector. The plane example calculates this change explicitly. Evaluation itself needs no inner product:</p>\n\\[(av+bw).\\lambda=a(v.\\lambda)+b(w.\\lambda).\\]\n<div class=\"definition\"><span class=\"definition-label\">LOWERING · FIX ONE INPUT OF THE PAIRING</span>\n<p>An inner product associates to each vector \\(v\\) a covector \\(v^\\flat\\):</p>\n\\[v\\longmapsto v^\\flat,\\qquad w.(v^\\flat)=\\langle v,w\\rangle.\\]\n<p>Fix the first input; let the second vary. This function of the second input is the covector.</p></div>\n<p>For row coordinate lists \\(x=v.c\\) and \\(y=w.c\\), the measurement is</p>\n\\[w.(v^\\flat)=[x]G[y]^{\\mathsf T}.\\]\n<p>Represent a covector by a column \\(B\\), so that evaluation is \\(w.\\lambda=[y]B\\). Symmetry of \\(G\\) gives the concrete operation</p>\n\\[v^\\flat\\longleftrightarrow B=G[x]^{\\mathsf T}.\\]\n<p><strong>Transpose the row, then multiply by the Gram matrix on the left.</strong> Conversely, the vector \\(\\lambda^\\sharp\\) associated to a covector with column \\(B\\) has row coordinates</p>\n\\[[\\lambda^\\sharp.c]=(G^{-1}B)^{\\mathsf T}.\\]\n<p>Here the row describes a vector and the column describes a measurement. A column can also represent a vector when we choose column-matrix notation; the shape of an array alone does not determine its role. In orthonormal coordinates, \\(G=I\\), so lowering reduces to transposition. In other coordinates, the metric supplies the correction.</p>\n<p>In finite dimensions this is an isomorphism \\(V\\to V^*\\). Positivity makes it injective, and the two spaces have the same dimension. Without a prescribed inner product, evaluation still makes sense, but this identification is no longer supplied.</p>\n<details><summary>Raising and lowering indices</summary>\n<p>Write the vector components with upper indices and the covector components with lower indices. With repeated indices summed,</p>\n\\[v_i=g_{ij}v^j,\\qquad v^i=g^{ij}v_j,\\qquad (g^{ij})=G^{-1}.\\]\n<p>This is the same operation in index notation.</p></details>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n<p>The coordinate functions \\(s,t\\) assign numbers to points on our plane. Their differentials measure changes in those numbers:</p>\n\\[w.\\mathrm ds=r,\\qquad w.\\mathrm dt=q,\\]\n<p>when \\(w.c=[r,q]\\). A linear polynomial \\(\\ell=\\alpha s+\\beta t\\) has the constant differential</p>\n\\[\\mathrm d\\ell=\\alpha\\,\\mathrm ds+\\beta\\,\\mathrm dt.\\]\n<p>Linear functions and constant one-forms each form a two-dimensional space. Differentiation connects them without using a metric.</p>\n<h4>Now use the metric.</h4>\n<p>For \\(v.c=[a,b]\\),</p>\n\\[v^\\flat=(2a+b)\\,\\mathrm ds+(a+2b)\\,\\mathrm dt.\\]\n<p>In particular, the vector with list \\([1,2]\\) gives the covector \\[4\\,\\mathrm ds+5\\,\\mathrm dt\\], represented by the column</p>\n\\[\\begin{bmatrix}4\\\\5\\end{bmatrix}.\\]\n<details><summary>A different column, the same measurement</summary>\n<p>In the alternative coordinates from the earlier chapter, the old coordinates satisfy \\(s=r+q\\) and \\(t=-r+q\\). The measurement \\(4s+5t\\) becomes</p>\n\\[4(r+q)+5(-r+q)=-r+9q.\\]\n<p>The same covector now has column</p>\n\\[\\begin{bmatrix}-1\\\\9\\end{bmatrix}.\\]\n<p>For the vector described by \\([1,2]\\) in the old coordinates and \\([-1/2,3/2]\\) in the new ones, either measurement returns \\(14\\). The columns differ; the covector has stayed the same.</p></details>\n<p>In the other direction, \\(\\mathrm ds\\) gives the gradient of \\(s\\), with coordinate list \\([2/3,-1/3]\\). Its ambient displacement is \\([2/3,-1/3,-1/3]\\): the projection of \\([1,0,0]\\) onto the plane.</p>\n<details><summary>A quadratic polynomial on the same plane</summary>\n\\[f=st,\\qquad \\mathrm df=t\\,\\mathrm ds+s\\,\\mathrm dt.\\]\n<p>At a point \\(p\\), the value \\(p.f\\) is a number; the differential \\(\\mathrm df_p\\) is a covector measuring directional change. The gradient is the vector \\((\\mathrm df_p)^\\sharp\\). If \\(p\\) has coordinates \\([s,t]\\), its coordinate list is</p>\n\\[\\left[\\frac{2t-s}{3},\\frac{2s-t}{3}\\right].\\]\n<p>The differential does not require a metric. The gradient does.</p></details>\n"
            },
            {
              "title": "The sphere and its tangent plane",
              "body": "\n<p>The functions \\(x,y,z\\) return a sphere point’s ambient coordinates. At a fixed point, their differentials are linear coordinate functions on the tangent space: they measure a tangent direction’s ambient components.</p>\n\\[v.\\mathrm dx_p=v_x,\\]\n\\[v.\\mathrm dy_p=v_y,\\qquad v.\\mathrm dz_p=v_z.\\]\n<p>For \\(p=[a,b,c]\\), tangency gives the relation</p>\n\\[a\\,\\mathrm dx_p+b\\,\\mathrm dy_p+c\\,\\mathrm dz_p=0.\\]\n<p>At our point \\(p=[1,1,1]/\\sqrt3\\), this becomes</p>\n\\[\\mathrm dx_p+\\mathrm dy_p+\\mathrm dz_p=0.\\]\n<p>Thus three differentials describe only two independent measurements. For example, \\(\\mathrm dx_p\\) and \\(-\\mathrm dy_p-\\mathrm dz_p\\) are the same covector on the tangent space.</p>\n<h4>Apply the metric.</h4>\n<p>In tangent coordinates \\([s,t]\\), the column for \\(\\mathrm dx_p\\) is</p>\\[B=\\begin{bmatrix}1\\\\0\\end{bmatrix}.\\]<p>Raising gives the row \\([2/3,-1/3]\\), whose ambient displacement is</p>\n\\[(\\mathrm dx_p)^\\sharp=\\left[\\frac23,-\\frac13,-\\frac13\\right].\\]\n<p>This is the gradient of the coordinate function \\(x\\) along the sphere. At a fixed point, a differential is a linear function of tangent vectors; as the point varies, the differentials form a one-form.</p>\n",
              "demo": "sphere-tangent"
            },
            {
              "title": "Functions on an interval",
              "body": "\n<p>Stay in the two-dimensional space \\(E=\\operatorname{span}\\{\\sin,\\cos\\}\\). Evaluation at zero is a covector:</p>\n\\[h.\\operatorname{ev}_0=0.h.\\]\n<p>If \\(h=a\\sin+b\\cos\\), this measurement returns \\(b\\). Its column is</p>\n\\[B=\\begin{bmatrix}0\\\\1\\end{bmatrix}.\\]\n<p>Raising with \\(G_E^{-1}=(2/\\pi)I_2\\) gives the representing vector</p>\n\\[(\\operatorname{ev}_0)^\\sharp=\\frac2\\pi\\cos.\\]\n\\[h.\\operatorname{ev}_0=\\left\\langle h,\\frac2\\pi\\cos\\right\\rangle.\\]\n<p>Here the vector is a function, while the covector measures functions. This representation is for the finite plane \\(E\\); it is not a claim about point evaluation on the entire continuous-function space.</p>\n"
            }
          ],
          "openExample": 1,
          "connection": "Evaluation at a fixed point and integration over a fixed interval are covectors on suitable function spaces."
        },
        {
          "title": "Project by retaining the perpendicular components.",
          "body": "\n<p>Let \\(W\\) be a finite-dimensional subspace with orthonormal basis \\(e_1,\\ldots,e_k\\). Orthogonal projection onto \\(W\\) is</p>\n\\[v.\\mathcal P_W=\\sum_{i=1}^k\\langle v,e_i\\rangle e_i.\\]\n<p>The retained vector \\(p=v.\\mathcal P_W\\) lies in \\(W\\), and the residual \\(r=v-p\\) is perpendicular to every vector in \\(W\\). For any \\(w\\in W\\),</p>\n\\[\\|v-w\\|^2=\\|r\\|^2+\\|p-w\\|^2.\\]\n<p>Consequently, \\(p\\) is the unique nearest point in \\(W\\). This is the same perpendicular decomposition and nearest-point argument we used in Euclidean geometry.</p>\n<p>For a line spanned by a nonzero vector \\(u\\), normalization can be written directly into the formula:</p>\n\\[v.\\mathcal P_u=\\frac{\\langle v,u\\rangle}{\\langle u,u\\rangle}\\,u.\\]\n<p>For independent directions \\(u_1,\\ldots,u_k\\) that are not orthonormal, write \\(p=\\sum_i a_i u_i\\). With their Gram matrix \\(G\\) and measurements \\(b_i=\\langle u_i,v\\rangle\\), the coefficients satisfy</p>\n\\[[a]G=[b].\\]\n<p>Thus the projection and Gram-matrix tools survive the abstraction. They depend on the inner product axioms, not on how the vectors are pictured.</p>\n",
          "examples": [
            {
              "title": "The plane",
              "body": "\n<p>Project the vector with coordinates \\([1,2]\\) onto the direction \\([1,0]\\), using the plane’s metric.</p>\n<p>The relevant inner product is \\(4\\), and the target direction has squared length \\(2\\). The projected coordinate list is therefore \\([2,0]\\), leaving residual \\([-1,2]\\).</p>\n\\[\\langle p,v-p\\rangle=0.\\]\n<p>In ambient coordinates, the perpendicular decomposition is</p>\n\\[[1,2,-3]=[2,0,-2]+[-1,2,-1].\\]\n<p>The squared lengths give</p>\n\\[14=8+6.\\]\n<p>Keeping just the first coordinate would have given the wrong projection. The Gram matrix supplies the correction.</p>\n"
            },
            {
              "title": "The sphere and its tangent plane",
              "body": "\n<p>At a unit sphere point \\(p=[a,b,c]\\), the radius is a unit normal. Projecting the first coordinate direction onto the tangent plane gives</p>\n\\[(\\mathrm dx_p)^\\sharp=[1,0,0]-a p.\\]\n<p>In the animation, the blue, green, and orange arrows represent the three coordinate differentials through the metric. The selected ambient direction is dashed; the purple arrow is the tangent vector being measured.</p>\n<p>For every tangent vector \\(v\\),</p>\n\\[\\langle v,(\\mathrm dx_p)^\\sharp\\rangle=v_x.\\]\n<p>The differential and its representing gradient give the same measurement. Projection constructs the gradient from the ambient coordinate direction.</p>\n\n<h4>Why the weighted measurements cancel.</h4>\n<p>On the unit sphere,</p>\n\\[x^2+y^2+z^2=1.\\]\n<p>Differentiating along tangent vectors and dividing by two gives the relation between the restricted one-forms:</p>\n\\[x\\,\\mathrm dx+y\\,\\mathrm dy+z\\,\\mathrm dz=0.\\]\n<p>At a point \\(p=[x,y,z]\\), this says that the weighted coordinate readings of every tangent vector sum to zero. Applying the metric identification gives the closing vector triangle in the animation.</p>\n",
              "demo": "sphere-tangent"
            },
            {
              "title": "Functions on an interval",
              "body": "\n<p>Take \\(f=\\sin\\) and \\(g=\\cos\\) on \\([0,\\pi]\\). They are perpendicular, each with squared length \\(\\pi/2\\). For any continuous function \\(h\\), its components along these two directions are</p>\n\\[a=\\frac{\\langle h,f\\rangle}{\\langle f,f\\rangle}=\\frac2\\pi\\int_0^\\pi h(t)\\sin t\\,dt,\\]\n\\[b=\\frac{\\langle h,g\\rangle}{\\langle g,g\\rangle}=\\frac2\\pi\\int_0^\\pi h(t)\\cos t\\,dt.\\]\n<p>The projection is \\(a\\sin+b\\cos\\). The remaining function is perpendicular to both directions. For example, if \\(h(t)=2\\sin t+3\\cos t+\\cos 3t\\), its two retained components are \\(2\\sin t\\) and \\(3\\cos t\\), and its residual is \\(\\cos 3t\\).</p>\n<p>On a full period \\([0,2\\pi]\\), the constant function and all the sine and cosine modes of positive integer frequency are mutually perpendicular. Retaining more of these components gives the successive Fourier approximations. <a href=\"#fourier\">Optional example: Fourier approximation.</a></p>\n<details><summary>The interval supplies part of the geometry</summary><p>On \\([0,\\pi/2]\\), the sine/cosine pairing is \\(1/2\\). They are no longer orthogonal.</p></details>\n"
            }
          ],
          "openExample": 2
        },
        {
          "title": "Coordinate readings extend to signed area.",
          "body": "\n<p>Return to a surface point \\(p\\). Imagine magnifying a shrinking patch around it, keeping the first-order displacements at a fixed scale. The limiting linear space is the tangent plane \\(T_pS^2\\). It extends without bound; the drawing shows a finite window.</p>\n<p>The functions \\(\\mathrm dx_p,\\mathrm dy_p,\\mathrm dz_p\\) are coordinates on this plane of tangent vectors:</p>\n\\[w.\\mathrm dx_p=w_x,\\qquad w.\\mathrm dy_p=w_y,\\qquad w.\\mathrm dz_p=w_z.\\]\n<p>They read a vector’s signed components. Two such readings turn an ordered pair of tangent vectors into the signed area of a projected parallelogram.</p>\n<div class=\"definition\"><span class=\"definition-label\">FIRST WEDGE PRODUCT · AN ORIENTED AREA MEASUREMENT</span>\n<p>For covectors \\(\\alpha,\\beta\\), define</p>\n\\[(u,v).(\\alpha\\wedge\\beta)=(u.\\alpha)(v.\\beta)-(u.\\beta)(v.\\alpha).\\]\n<p>In particular,</p>\n\\[(u,v).(\\mathrm dx_p\\wedge\\mathrm dy_p)=u_xv_y-u_yv_x.\\]\n<p>This determinant is the signed area in the coordinate plane. Exchanging the inputs reverses its sign. Parallel inputs give zero.</p></div>\n<p>The thermometer is the central picture: a form is a scalar measurement. A one-form reads one arrow; a two-form reads an ordered pair. The arrows change while the measuring rule stays fixed. No inner product is needed to form a wedge product.</p>\n<details><summary>What the zoom means</summary>\n<p>For a unit sphere point \\(p\\) and a fixed tangent vector \\(w\\), the surface point in its direction is</p>\n\\[\\frac{p+\\epsilon w}{\\|p+\\epsilon w\\|}.\\]\n<p>Translate back to \\(p\\) and magnify by \\(1/\\epsilon\\):</p>\n\\[\\frac1\\epsilon\\left(\\frac{p+\\epsilon w}{\\|p+\\epsilon w\\|}-p\\right)\\longrightarrow w.\\]\n<p>Every fixed tangent vector appears in this limit. The tangent plane is the linear model of the surface at the chosen point.</p></details>\n<details><summary>From signed area to signed volume</summary>\n<p>Three coordinate forms measure the signed volume of a parallelepiped:</p>\n\\[(u,v,w).(\\mathrm dx\\wedge\\mathrm dy\\wedge\\mathrm dz)=\\det\\begin{bmatrix}u_x&u_y&u_z\\\\v_x&v_y&v_z\\\\w_x&w_y&w_z\\end{bmatrix}.\\]\n<p>In a two-dimensional tangent plane, any three tangent vectors are dependent, so this volume is zero. A nonzero volume measurement requires three independent directions.</p></details>\n",
          "demo": "tangent-area",
          "connection": "The Jacobian determinant in calculus measures the same oriented area or volume as a wedge product."
        }
      ]
    },
    {
      "id": "lattices",
      "part": "III",
      "number": "08",
      "short": "Lattices and a four-dimensional tile",
      "title": "Discrete points.<br>A space underneath.",
      "subtitle": "A lattice retains the geometry of its ambient space but restricts the allowed coordinates to integers. The hat and turtle meet here, on a four-dimensional lattice.",
      "concepts": [
        "Integer coordinates",
        "Oblique lattice bases",
        "Hat–turtle projections"
      ],
      "intro": "A vector space allows every real combination of its basis directions. A lattice keeps only integer combinations. This is a precise way to make space discrete, and a reason to distinguish a coordinate grid from the Euclidean geometry it carries.",
      "sections": [
        {
          "title": "A lattice is built from whole steps.",
          "body": "<div class=\"definition\"><span class=\"definition-label\">DEFINITION · LATTICE</span><p>For linearly independent vectors \\(u_1,\\ldots,u_k\\) in \\(\\mathbb R^n\\), the lattice they generate is</p>\\[L=\\left\\{\\sum_{i=1}^k z_i u_i:z_i\\in\\mathbb Z\\right\\}.\\]<p>It is discrete in its span. It has full rank when \\(k=n\\).</p></div><p>The familiar square grid is one example. A triangular grid uses two equal-length basis vectors at an angle of \\(\\pi/3\\). Perpendicular coordinates are convenient but are not part of the definition.</p><p>Adding lattice points or taking integer multiples stays in the lattice. Arbitrary real scaling does not. Allowing rational coefficients instead of integers would give a dense set in the span, so it would lose this discreteness.</p><p>The Gram matrix measures lengths and angles in any such basis. Integer coordinates describe which points belong to the lattice; the Gram matrix describes their geometry.</p>",
          "connection": "Integer-coefficient polynomials of degree at most \\(n\\) form a lattice in the real polynomial space."
        },
        {
          "title": "The tile’s lattice coordinates carry a Gram matrix.",
          "body": "<p>The hat–turtle boundary has fourteen fixed vertices in a rank-four lattice. They are stored as integer tuples \\([p,q,r,s]\\). These coefficients refer to two triangular lattice bases. Their Cartesian coordinates are</p>\\[[x_1,x_2,x_3,x_4]=\\left[p+\\frac q2,\\frac{\\sqrt3 q}{2},\\frac{\\sqrt3 r}{2},\\frac r2+s\\right].\\]<p>The corresponding Gram matrix is</p>\\[G=\\begin{pmatrix}1&1/2&0&0\\\\1/2&1&0&0\\\\0&0&1&1/2\\\\0&0&1/2&1\\end{pmatrix}.\\]<p>For the tracked vertex \\(x=[1,-2,0,-1]\\), its squared distance from the first vertex is \\([x]G[x]^{\\mathsf T}=4\\). Squaring and adding the four integer coefficients would give the wrong measurement.</p>",
          "note": "The basis, its metric, and the viewing map play different roles. Keeping them separate makes the geometry computable."
        },
        {
          "title": "The object stays fixed. Its image changes.",
          "body": "<p>Write the Cartesian coordinate list of a point as \\(x=[x_1,x_2,x_3,x_4]\\). The screen map \\(m_\\theta\\) sends this list to</p>\\[x.m_\\theta=[(\\cos\\theta)x_1+(\\sin\\theta)x_3,(\\cos\\theta)x_2+(\\sin\\theta)x_4].\\]<p>In orthonormal Cartesian coordinates, \\([x.m_\\theta]^{\\mathsf T}=M_\\theta[x]^{\\mathsf T}\\). Its matrix is</p>\\[M_\\theta=\\begin{pmatrix}\\cos\\theta&0&\\sin\\theta&0\\\\0&\\cos\\theta&0&\\sin\\theta\\end{pmatrix}.\\]<p>The same fixed boundary gives the hat at \\(\\theta=\\pi/3\\) and the turtle at \\(\\theta=\\pi/6\\). Its fourteen vertices span four dimensions. A rigid three-dimensional model cannot preserve all of their Euclidean distances.</p><div class=\"definition\"><span class=\"definition-label\">A PROJECTION AND ITS SCREEN COORDINATES</span><p><span data-row-copy=\"The columns of\" data-column-copy=\"The rows of\"></span> \\(M_\\theta\\) are orthonormal, so \\(M_\\theta M_\\theta^{\\mathsf T}=I_2\\). The orthogonal projection within \\(\\mathbb R^4\\) is</p>\\[\\Pi_\\theta=M_\\theta^{\\mathsf T}M_\\theta.\\]<p>The rectangular map \\(M_\\theta\\) records that projection in an orthonormal basis of the viewing plane.</p></div><p>The lift follows <a href=\"https://www.math.univ-toulouse.fr/~cheritat/2023-monotile/4D-lift/index.html\" target=\"_blank\" rel=\"noopener\">Nan Ma and Arnaud Chéritat</a>. Here we use the fixed boundary from <a href=\"https://liuyao12.github.io/geometric-tree-search/apps/hat-turtle-projection/?view=tile\" target=\"_blank\" rel=\"noopener\">the existing hat–turtle construction</a>.</p><p>Use <em>Hat</em> and <em>Turtle</em> to turn the viewing plane smoothly, or play the whole transition. The live matrix gives the same map used to place every dot and every boundary vertex.</p>\n<div class=\"observation\"><span class=\"observation-label\">A DENSE IMAGE DOES NOT REQUIRE A DENSE LATTICE</span><p>For this lattice, put \\(t=\\tan\\theta/\\sqrt3\\). A rational value of \\(t\\) gives a discrete lattice image; an irrational value gives an image dense in the plane. Hat and turtle have \\(t=1\\) and \\(t=1/3\\). They are not the only exceptions: the <em>Other lattice view</em> button uses \\(t=1/2\\), at an angle of about \\(40.9^\\circ\\).</p></div>\n<details class=\"tile-math-note\"><summary>Why the rational slope matters</summary><p>After dividing the projected coordinates by \\(\\cos\\theta\\) and expressing them in the first triangular basis, a lattice point has coordinates</p>\\[\\bigl(p+t(r-s),\\ q+t(r+2s)\\bigr).\\]<p>For rational \\(t\\), these lie in a grid with a fixed common denominator. For irrational \\(t\\), the image contains all pairs whose coordinates belong to \\(\\mathbb Z+3t\\mathbb Z\\), which is dense in \\(\\mathbb R\\). The displayed dots are always a finite sample; increasing the sample can suggest this density but cannot prove it.</p></details>\n<p>The two perpendicular coordinates are</p>\\[x.n_\\theta=[-(\\sin\\theta)x_1+(\\cos\\theta)x_3,-(\\sin\\theta)x_2+(\\cos\\theta)x_4].\\]\n<p>The lower view shows these hidden coordinates relative to the tile’s center. A round window selects a thickened affine viewing plane in the original space; the opacity falls smoothly with perpendicular distance from its center. Move or narrow the window and watch different lattice points come forward.</p><p>The lifted boundary spans four dimensions, so it is not contained in a single affine plane. The initial window is thick enough to include all its vertices. Keeping a bounded window gives a locally finite selection of projected points, even when the image of the entire lattice is dense. The fading display is a soft illustration of this selection, not a reconstruction of a full hat tiling.</p>",
          "demo": "hat-turtle"
        }
      ],
      "optional": true
    },
    {
      "id": "fourier",
      "part": "supplement",
      "number": "08",
      "short": "Projection becomes Fourier",
      "title": "Approximation is<br>a geometric operation.",
      "subtitle": "Use a finite family of perpendicular functions as directions. Fourier coefficients are projection coordinates.",
      "concepts": [
        "Fourier coefficients",
        "Gram matrix",
        "Finite projections"
      ],
      "intro": "The nearest-point construction returns in a new setting. Replace a plane by a finite-dimensional space of functions, and replace the dot product by an integral.",
      "sections": [
        {
          "title": "The projection equations survive unchanged.",
          "body": "<p>For this chapter, use the full-period interval \\([0,2\\pi]\\) and its integral inner product. The squared lengths of sine and cosine are now \\(\\pi\\), rather than \\(\\pi/2\\) as in the preceding chapter.</p>\n            <p>For independent functions \\(u_1,\\ldots,u_k\\), the best approximation \\(p=\\sum_jc_ju_j\\), in the integral norm, satisfies the same matrix equations. Use the coefficient list \\(a=[c_1,\\ldots,c_k]\\), measurement list \\(b\\), and their matrices \\(C,D\\) as in the finite-dimensional chapter:</p>\\[GC=D,\\qquad G_{ij}=\\langle u_i,u_j\\rangle,\\qquad b_i=\\langle u_i,f\\rangle.\\]\n            <p>For the trigonometric family \\(1,\\cos x,\\sin x,\\ldots,\\cos Nx,\\sin Nx\\), the Gram matrix is diagonal:</p>\\[G=\\operatorname{diag}(2\\pi,\\pi,\\pi,\\ldots,\\pi,\\pi).\\]\n            <p>The resulting projection is</p>\\[x.(f.P_N)=\\frac{a_0}{2}+\\sum_{n=1}^{N}\\bigl(a_n\\cos nx+b_n\\sin nx\\bigr),\\]\n            \\[a_n=\\frac1\\pi\\int_0^{2\\pi}(x.f)\\cos nx\\,dx,\\qquad b_n=\\frac1\\pi\\int_0^{2\\pi}x.f\\sin nx\\,dx.\\]\n            <p>The constant direction has squared length \\(2\\pi\\), which accounts for the factor \\(a_0/2\\).</p>",
          "demo": "fourier"
        },
        {
          "title": "Finite projection first. Infinite expansion next.",
          "body": "\n            <p>Every finite partial sum is an ordinary projection onto a finite-dimensional subspace. Its residual is perpendicular to every retained mode.</p>\\[\\|f\\|^2=\\|f.P_N\\|^2+\\|f-f.P_N\\|^2.\\]\n            <p>As the approximation spaces grow, the projection error cannot increase. This is already a rigorous geometric statement, without resolving every question about infinite series.</p>\n            <div class=\"observation\"><span class=\"observation-label\">CONVERGENCE NEEDS ITS OWN QUESTION</span><p>Convergence in the integral norm, pointwise convergence, and uniform convergence are different claims. An infinite orthogonal expansion also differs from a finite algebraic basis expansion.</p></div>\n            <p>The side example approximates a continuous periodic triangle wave. Further examples can explore discontinuities and introduce the space of square-integrable functions, with functions equal almost everywhere identified.</p>",
          "note": "For a periodic triangle wave \\(x.f=|x-\\pi|-\\pi/2\\), the only nonzero Fourier coefficients are \\(a_n=4/(\\pi n^2)\\) for positive odd \\(n\\). Its average is zero.<br><br><strong>The same idea in function spaces.</strong> For a square-integrable periodic function, the sum of the squared lengths of all orthogonal Fourier components equals the squared length of the function (in the integral norm). This is the Pythagorean theorem for Fourier series, known as Parseval’s identity."
        }
      ],
      "supplement": true,
      "returnTo": "inner-products"
    },
    {
      "id": "operators",
      "part": "supplement",
      "number": "09",
      "short": "Eigenfunctions and modes",
      "title": "A shape that<br>keeps its identity.",
      "subtitle": "Return to eigenvectors through operators on functions. The same modes used for approximation can have simple dynamics.",
      "concepts": [
        "Linear operators",
        "Eigenfunctions",
        "Independent modes"
      ],
      "intro": "An eigenvector retains its direction under a map. An eigenfunction retains its shape under an operator, changing only by a scalar factor.",
      "sections": [
        {
          "title": "Differentiation becomes a geometric operation.",
          "body": "\n            <p>On the finite-dimensional trigonometric space</p>\\[V_N=\\operatorname{span}\\{1,\\cos x,\\sin x,\\ldots,\\cos Nx,\\sin Nx\\},\\]\n            <p>the operator \\(T=-d^2/dx^2\\) preserves the space. Write \\(x.c_n=\\cos nx\\) and \\(x.s_n=\\sin nx\\); then</p>\\[c_n.T=n^2c_n,\\qquad s_n.T=n^2s_n.\\]\n            <div class=\"definition\"><span class=\"definition-label\">DEFINITION · EIGENFUNCTION</span><p>A nonzero function \\(f\\) in an operator's domain is an eigenfunction if</p>\\[f.T=\\lambda f.\\]</div>\n            <p>In this finite-dimensional setting, the trigonometric basis diagonalizes \\(T\\). Moving to a larger function space will require us to specify the operator's domain and boundary conditions.</p>",
          "demo": "eigenfunction",
          "connection": "Exponentials are eigenvectors of differentiation; geometric sequences are eigenvectors of shift. Hence characteristic polynomials occur in both differential equations and recurrences."
        },
        {
          "title": "Modes turn evolution into scalar equations.",
          "body": "\n            <p>For the heat equation on a periodic interval, an individual mode evolves as</p>\\[(x,t).u=e^{-n^2t}\\cos nx.\\]\n            <p>Its shape stays the same while its amplitude decreases. Higher-frequency modes decay more quickly. A finite sum evolves by letting each mode follow its own scalar equation.</p>\n            <p>This connects two uses of the same functions: they provide perpendicular directions for approximation and simple modes for an operator.</p>\n            <h3>Beyond this first draft</h3><p>We can now separate addition and scaling from measurement to introduce general vector spaces. Later, composition of invertible maps leads to groups; changing the field leads to finite geometries, coding, and matrix groups.</p>\n            <p>The Fano plane and its matrix symmetries will supply a final motivation for the Sylow theorems, without requiring their proofs.</p>",
          "note": "The later algebraic chapters are planned rather than drafted. They will preserve the same pattern: a concrete example alongside the structure it motivates.<br><br><strong>The same idea in function spaces.</strong> For polynomials, translation by \\(h\\) is exactly \\(I+hD+h^2D^2/2!+\\cdots\\), where \\(D\\) is differentiation and the sum terminates. Taylor’s formula is the exponential of a linear operator."
        },
        {
          "title": "Matrices acting on polynomials",
          "body": "<p>On the space of all polynomials, use the basis \\(1,x,x^2,\\ldots\\). Each polynomial has only finitely many nonzero coefficients. The matrices below use the column convention before any transposition by the notation switch.</p>\n<p>Differentiation \\(D:f\\mapsto f'\\), multiplication \\(M:f\\mapsto xf\\), and translation \\(T_h:f\\mapsto f(x+h)\\) have matrices</p>\n\\[D=\\begin{pmatrix}0&1&0&0&\\cdots\\\\0&0&2&0&\\cdots\\\\0&0&0&3&\\cdots\\\\0&0&0&0&\\ddots\\\\\\vdots&\\vdots&\\vdots&\\ddots&\\ddots\\end{pmatrix},\\]\n\\[M=\\begin{pmatrix}0&0&0&0&\\cdots\\\\1&0&0&0&\\cdots\\\\0&1&0&0&\\cdots\\\\0&0&1&0&\\ddots\\\\\\vdots&\\vdots&\\vdots&\\ddots&\\ddots\\end{pmatrix},\\]\n\\[T_h=\\begin{pmatrix}1&h&h^2&h^3&\\cdots\\\\0&1&2h&3h^2&\\cdots\\\\0&0&1&3h&\\cdots\\\\0&0&0&1&\\ddots\\\\\\vdots&\\vdots&\\vdots&\\ddots&\\ddots\\end{pmatrix}.\\]\n<p>Each column has finitely many nonzero entries, so these matrices act on finite coefficient lists padded with zeros without convergence problems. For \\(h=1\\) the translation matrix contains binomial coefficients. The product rule says that differentiating \\(xf\\) and subtracting \\(xf'\\) returns \\(f\\). Taylor's formula says that translation is the exponential of differentiation, with a terminating series on each polynomial.</p>",
          "note": "The matrices are infinite, but every individual polynomial calculation is finite."
        },
        {
          "title": "Maps between function spaces",
          "body": "<p>Let \\(P\\) be the plane \\(x+y+z=0\\). Restriction sends a polynomial on \\(\\mathbb R^3\\) to a polynomial function on \\(P\\). It respects addition and scaling.</p><p>For homogeneous quadratic polynomials, take the input basis \\(x^2,xy,xz,y^2,yz,z^2\\) and the output basis \\(x^2,xy,y^2\\). Substituting \\(z=-x-y\\) gives the rectangular matrix</p>\n\\[R=\\begin{pmatrix}1&0&-1&0&0&1\\\\0&1&-1&0&-1&2\\\\0&0&0&1&-1&1\\end{pmatrix}.\\]\n<p>For example, \\(xz\\) restricts to \\(-x^2-xy\\). Different input polynomials can give the same output function; every quadratic function on the plane is obtained this way.</p>\n<p>Another map from two-variable polynomials to one-variable polynomials integrates out a variable:</p>\n\\[f(x,y)\\mapsto\\int_0^1 f(x,y)\\,dy,\\qquad x^iy^j\\mapsto\\frac{x^i}{j+1}.\\]\n<p>More generally, a map \\(\\phi:X\\to Y\\) gives a linear map in the opposite direction on all real-valued functions: \\(f\\mapsto f\\circ\\phi\\). Restriction, translation, and reflection are examples. The original map need not be linear.</p>",
          "note": "A linear map need not preserve the space on which it acts. Restriction and integration can change the underlying domain of the functions."
        }
      ],
      "supplement": true,
      "returnTo": "eigenvectors"
    }
  ]
};
