/**
 * The project's publications and presentations, newest additions at the end.
 * Research Findings lists them in this order.
 *
 * This is the one part of the site that keeps growing: to add a publication,
 * copy an entry and change its fields. (It is shaped so that the list can
 * move into Sanity without the page changing.)
 */

export interface Publication {
  /** Authors and year, as they open the citation: "Vogelstein, L. (2024)." */
  authors: string
  title: string
  /** Where the title links: the paper itself */
  url: string
  /** The rest of the citation, after the title. HTML, for the italics. */
  source: string
  /** The plain-language summary: paragraphs and quotes, as HTML */
  summary: string
  /** What it is, for the line "Read this paper if you want to learn more about:" */
  kind: 'paper' | 'symposium'
  /** The points under that line */
  readIf: string[]
}

export const publications: Publication[] = [
  {
    authors: "Wagh, A., Vogelstein, L., & Champion, D. (2024).",
    title: "Fused Representations: Linking Choreographic and Digital NetLogo Modeling through Intermodal Inquiry",
    url: "https://repository.isls.org/bitstream/1/11160/1/ICLS2024_714-721.pdf",
    source: "In <em>Proceedings of the 18th International Conference of the Learning Sciences-ICLS 2024, pp. 714-721</em>. International Society of the Learning Sciences.",
    summary: `
      <p>In this piece, we share an example of the kind of scientific models created during our camps through collaborations of middle schoolers, professional scientists, and professional choreographers: a two-part model of the scientific research topic of how the cells in a spine behave before—and after—an&nbsp;injury.</p>
      <p>One part of the model was a digitally-coded, made in the programming platform NetLogo, as rules for agents or “turtles” to enact. The other part was choreographed physically, as a dance performed by humans. Both parts were important, as one of the middle schoolers explains:</p>
      <blockquote><p>“If we didn’t have our dance, our Netlogo wouldn’t be like– it would still make sense, it just wouldn’t be as clear. But if– and if we didn’t have the NetLogo, our dance wouldn’t be as clear, ‘cause it’s like helpful to see like one perspective from another, like real life and computer.” (Brandi, age XX)</p></blockquote>
      <blockquote><p>“Well [NetLogo and choreography offer] different things because like some things you can’t really do in NetLogo, so you would have to do it with your body or explaining with your words, but some things you can’t do in real life because it’s more like a computer thing than a person thing. […] Oh, like how […] we had less people than, but in NetLogo you can just– [code] 200 turtles and then 200 turtles would pop up.” (Brandi, age XX)</p></blockquote>
    `,
    kind: "paper",
    readIf: [
      "What happened in the first iteration of our camp",
      "An example of what kids, professional scientists, and professional choreographers made together",
      "An example of how kids and professional scientists can use their bodies to make helpful suggestions during scientific inquiry",
      "Theoretical connections between agent based modeling and choreographic modeling",
    ],
  },
  {
    authors: "Vogelstein, L., Champion, D., Wagh, A., & Appleby, L. (2024).",
    title: "Growing into Collective Forms of Scientific Inquiry: The Dignifying Affirmation of Timid, Half-baked Ideas",
    url: "https://repository.isls.org/bitstream/1/10651/1/ICLS2024_1179-1182.pdf",
    source: "In <em>Proceedings of the 18th International Conference of the Learning Sciences-ICLS 2024, pp. 1179-1182</em>. International Society of the Learning Sciences.",
    summary: `
      <p>It can be easy to pay attention to the loudest person—or boldest dancer—in a room, but this means that we may miss ideas which are often expressed more quietly, such as those which are valuable but still somewhat raw.</p>
      <p>In this piece, we share an example—from the Choreographing Science camp—of a relatively quiet form of participation being taken up in in ways that helped the group get even more ideas and ask even more questions. A middle schooler suggested that the biomechanics of walking was “like a puppet”, and the group engaged in discussions and dance-research to explore marionettes as tools for thinking about biomechanics.</p>
    `,
    kind: "paper",
    readIf: [
      "The kinds of dance-based activities that grew from youth ideas during our camps",
      "Why paying attention to quieter forms of participation is important in supporting learning and creativity",
      "How choreographic tools can support scientific inquiry",
    ],
  },
  {
    authors: "Vogelstein, L., Wagh, A., Champion, D. (2025).",
    title: "Towards Expansive and Equitable Modeling: Syncretic Modeling through the Lenses of Dance, Science, and Computation",
    url: "https://repository.isls.org/bitstream/1/11293/1/ICLS2025_1449-1453.pdf",
    source: "In <em>Proceedings of the 19th International Conference of the Learning Sciences-ICLS 2025, pp. 1449-1453</em>. International Society of the Learning Sciences.",
    summary: `
      <p>When experts speak, their words are often taken as the end of a story, rather than the beginning of one. At the Choreographing Science camps, we were excited to see that when the professional scientists explained their research at the Choreographing Science camps, professional scientists’ explanations instead sparked further inquiry.</p>
      <p>In this piece, we share a story of a professional scientist’s explanation serving as a beginning that youth could expand on through choreographic tools. We argue that this building-on-explanations rather than taking them as finalized knowledge happened because normal barriers between science and dance were absent, movement and computation were both available for sense-making, and youth and adults could together learn and collaborate in their investigations.</p>
    `,
    kind: "paper",
    readIf: [
      "What happened in the first iteration of our camp",
      "An example of how kids, scientists, and choreographers engaged in embodied scientific inquiry together",
      "An example of how authentic scientific modeling can center kids’ ideas and perspectives",
      "Theoretical connections between agent based modeling and choreographic modeling",
    ],
  },
  {
    authors: "Vogelstein, L., Steinberg, R., Thomas, C., Champion, D., Wagh, A., & Appleby, L. (2024).",
    title: "Cultivating care through choreographic forms of interaction analysis",
    url: "https://repository.isls.org/bitstream/1/10839/1/ICLS2024_1926-1933.pdf",
    source: "In Love, C. &amp; Jen, T. symposium, Caring Relations Across Interaction Analysis Labs. <em>Published in the proceedings of the International Society of the Learning Sciences Annual Meeting 2024</em>.",
    summary: `
      <p>This piece presents dancing as a form of analysis of video recordings of youth learning.</p>
      <p>Usually researchers study video recordings of youth learning by watching the videos while sitting still. To more fully embrace the embodied aspects of sensemaking, we started using choreographic tools to dance in response to the recordings we wanted to analyze.</p>
      <p>By engaging with our data as works of dance, we find ourselves able to appreciate not only the content but also the tone and texture of people’s contributions when learning in a group. We see this approach as way to express and reinforce care towards all the beings involved.</p>
    `,
    kind: "symposium",
    readIf: [
      "What it means to collaborate with artists as co-researchers",
      "Ethical considerations in qualitative methods for video analysis",
    ],
  },
  {
    authors: "Vogelstein, L., Burley, X., Springer, A., Champion, D., Wagh, A., Steinberg, R., & Varone, D. (2024).",
    title: "Leveraging co-analysis to disrupt normative citation practices in interdisciplinary collaborations with artists",
    url: "https://repository.isls.org/bitstream/1/10834/1/ICLS2024_1894-1901.pdf",
    source: "In Pierson, A., &amp; Keifert, D. T. symposium, Co-Research in Video Analysis: Shifts Towards Ethical Validity. <em>Published in the proceedings of the International Society of the Learning Sciences Annual Meeting 2024</em>.",
    summary: `
      <p>We were writing a research paper about a dance-science activity from one of the Choreographing Science camps when we got stuck. We wanted to write about a choreographic tool we used in the camp, but we couldn’t do it in the normal way we write academic papers—we had no way to formally reference where that choreographic tool came from.</p>
      <p>For us, this highlighted the different ways knowledge is held and passed on in the arts and sciences: Academics do it through papers, so they can quickly reference those papers in their future writing, but most dancers and choreographers do it by talking and dancing with each other. That’s why when we were writing about ideas that dancers have developed, there was nothing written down to point to as evidence that the idea has existed—and who developed it.</p>
      <p>As scholars committed to developing ethical partnerships with collaborators working in an interdisciplinary team, we felt like we had to fix this. So we came up with an idea which we share here.</p>
    `,
    kind: "symposium",
    readIf: [
      "How we think about the ethics of interdisciplinary research partnerships with artists",
      "Developing ethical research partnerships",
    ],
  },
  {
    authors: "Vogelstein, L. (2024).",
    title: "Using Choreographic Lenses to Provide Evidence of (Embodied) Learning: Pushing beyond word-based evidence of changes in participation",
    url: "https://repository.isls.org/bitstream/1/10851/1/ICLS2024_2013-2020.pdf",
    source: "In Vogelstein, L. &amp; Woods, P. symposium, Doing Learning Sciences Research In &amp; Through the Arts. <em>Published in the proceedings of the International Society of the Learning Sciences Annual Meeting 2024</em>.",
    summary: `
      <p>In learning environments where dance and movement are used as ways of thinking, it isn’t always obvious from people’s words alone what they learned.</p>
      <p>As artist-scholars who design and study these environments, we had to find evidence of learning in the way people move instead of what they have to say. We share some ideas about that in this piece.</p>
    `,
    kind: "symposium",
    readIf: [
      "Methods for researching embodied learning",
      "Research about art learning that uses artistic methods",
    ],
  },
]
