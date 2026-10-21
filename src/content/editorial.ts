/** Original English editorial content based on confirmed project information. */
export type EditorialArticle = {
  slug: string
  title: string
  excerpt: string
  project: string
  category: string
  categorySlug: string
  caption: string
  takeaways: string[]
  ctaLabel: string
  ctaUrl: string
  sections: { heading: string; paragraphs: string[]; links?: { label: string; url: string }[] }[]
}
export const editorialArticles: EditorialArticle[] = [
  {
    slug: 'inside-baran-townhouses',
    title: 'Inside Baran Townhouses: Five Homes, One Distinct Residential Project',
    excerpt:
      'Explore the scale, layout and completed-project imagery of Baran Townhouses, and discover what to review before starting a leasing conversation.',
    project: 'baran-townhouses',
    category: 'Project stories',
    categorySlug: 'project-stories',
    caption: 'Completed exterior project photography of Baran Townhouses, Miami.',
    takeaways: [
      'Five completed townhouses in Miami.',
      'Three bedrooms, two bathrooms and two parking spaces per residence.',
      'Current availability and individual-home details are confirmed with the leasing team.',
    ],
    ctaLabel: 'Explore Baran Townhouses',
    ctaUrl: '/baran-townhouses',
    sections: [
      {
        heading: 'A residential project at a personal scale',
        paragraphs: [
          'A property portfolio becomes easier to understand when you look closely at one development. Baran Townhouses brings a residential dimension to Patak Holdings: five completed boutique homes in Miami, presented alongside the group’s commercial projects in the United States and Türkiye. Its small collection gives the project a distinct identity within the wider portfolio.',
          'The confirmed layout is straightforward: each residence has three bedrooms, two bathrooms and two car spaces. Those facts provide a useful starting point for comparing the homes with your requirements. They do not, on their own, describe every detail of an individual residence. A floor plan, current photographs and a conversation with the team help turn an initial impression into a more informed understanding.',
        ],
      },
      {
        heading: 'Begin with the way you use a home',
        paragraphs: [
          'Before focusing on a particular residence, think about how its rooms would support your daily life. Which spaces need to work together? How would you use three bedrooms? What storage, furniture or work-from-home requirements would you want to check during a visit? These practical questions make a floor plan more useful than simply counting rooms.',
          'Parking is another concrete part of the published project information: two car spaces per home. For any further practical requirements, such as access arrangements or the suitability of a particular space, ask the team about the specific residence rather than assuming that an exterior photograph answers the question.',
        ],
      },
      {
        heading: 'Read the photographs and design imagery together',
        paragraphs: [
          'The project presentation distinguishes completed exterior photography from original interior design renders. Exterior photographs introduce the development’s form and setting. Renders help explain a design direction, but they are not a record of the present interior of a particular available home.',
          'When considering a residence, use each image for the information it can actually provide. Ask which photographs relate to the home you are discussing, and request the relevant floor plan when available. This approach keeps the visual presentation useful without treating an illustration as a promise about furnishings, finishes or current condition.',
        ],
      },
      {
        heading: 'Project completion and leasing availability are different',
        paragraphs: [
          'Baran Townhouses is completed. That describes the project’s development status; it does not mean that all five residences are vacant or available at the same time. Availability is managed at residence level and can change as conversations progress.',
          'The website supports a project-level inquiry and, where verified individual records are published, a residence-specific inquiry. If you have not chosen a home, you can still explain your requirements to the team. There is no need to select a residence simply to start the conversation.',
        ],
      },
      {
        heading: 'Make your next step specific',
        paragraphs: [
          'A useful inquiry includes your preferred move-in period, the best way to contact you and the questions that will help you decide whether to explore further. If a particular home interests you, send the inquiry from its detail page so that the team can connect your message with that residence.',
          'The next step is a direct discussion about current options, lease terms and viewing arrangements. Submitting the form records your interest; it does not reserve a home or confirm an appointment. The aim is to make that first exchange clear, so that the information you receive relates to the space and timing you actually have in mind.',
        ],
        links: [
          { label: 'View the project and its photography', url: '/baran-townhouses' },
          {
            label: 'Read how the leasing inquiry process works',
            url: '/posts/leasing-at-baran-what-to-expect',
          },
        ],
      },
    ],
  },
  {
    slug: 'leasing-at-baran-what-to-expect',
    title: 'Leasing at Baran Townhouses: What to Expect from Your First Inquiry',
    excerpt:
      'A practical guide to choosing a residence, sharing your preferences and preparing for a conversation about availability, lease terms and a viewing.',
    project: 'baran-townhouses',
    category: 'Leasing guides',
    categorySlug: 'leasing-guides',
    caption: 'Baran Townhouses project photography. Availability is confirmed for each residence.',
    takeaways: [
      'You can inquire about the project without choosing a particular home.',
      'A preferred viewing format or time is a request, not a confirmed appointment.',
      'The team confirms current availability and lease terms directly.',
    ],
    ctaLabel: 'Start a leasing conversation',
    ctaUrl: '/baran-townhouses#leasing-inquiry',
    sections: [
      {
        heading: 'Start with the project, then narrow your questions',
        paragraphs: [
          'A good leasing conversation begins before an application or agreement. It starts with understanding the property and deciding what you need to know next. Baran Townhouses is a completed development of five homes in Miami, each with three bedrooms, two bathrooms and two car spaces. The project page is the place to begin reviewing its presentation.',
          'If an individual residence has a published detail page, review that record alongside the general project information. Look for the home’s verified description, photographs and floor plan when supplied. If the information you need is not yet published, make it a question for the team rather than filling the gap with an assumption.',
        ],
      },
      {
        heading: 'Choose a home, or leave your preference open',
        paragraphs: [
          'You do not need to identify a particular residence to make an inquiry. A project-level message is useful when your timing or requirements are still taking shape. Explain what you are looking for and the team can discuss which options, if any, are currently relevant.',
          'If you do have a preferred home, use its inquiry form. The residence is selected for you and saved with your request, helping the team understand exactly which listing prompted the conversation. A residence marked reserved or leased does not offer an individual inquiry form; the general contact route remains available for questions about other options.',
        ],
      },
      {
        heading: 'Share the details that make a reply useful',
        paragraphs: [
          'Provide your name, email address and, if you prefer a call, your phone number. A preferred move-in date gives the team context, even though it does not guarantee that a residence will be available on that date. State which contact method works best for you.',
          'Use the message field for practical questions: the floor plan you want to discuss, information you would like to see before visiting, or points about the leasing process. You can also express interest in an in-person or remote viewing and suggest a convenient period. The team will confirm what arrangements are possible. Do not include identity documents, bank details or other sensitive application material in this initial inquiry.',
        ],
      },
      {
        heading: 'Understand what happens after submission',
        paragraphs: [
          'The website saves the inquiry and provides a reference number. Keep that number for later correspondence. The team can associate the request with the project and selected residence, review your preferences and record follow-up as the conversation progresses.',
          'Saving an inquiry and delivering an email are separate steps. The on-screen reference is your confirmation that the request has been recorded. It is not a reservation, an approval or a statement that a viewing has been booked. Any appointment, current availability and proposed next step are confirmed directly by the team.',
        ],
      },
      {
        heading: 'Prepare for a clearer viewing conversation',
        paragraphs: [
          'Before a viewing, ask which home you will be discussing, whether current photographs and a plan are available, and which practical questions can be addressed during the visit. Keep notes on the layout and details that matter most to you so that different options can be compared consistently.',
          'Rental terms, any advertised price and the details of a potential agreement should be discussed for the particular residence and current circumstances. This guide explains the inquiry journey rather than setting lease conditions. A direct conversation is the next step when you are ready to move from general interest to specific information.',
        ],
        links: [
          { label: 'Send a Baran leasing inquiry', url: '/baran-townhouses#leasing-inquiry' },
          { label: 'Explore the five-home project', url: '/posts/inside-baran-townhouses' },
        ],
      },
    ],
  },
  {
    slug: 'denizli-office-showroom-project-story',
    title: 'Denizli Office & Showroom: A Completed Project Connected to Our Textile Roots',
    excerpt:
      'Discover how the completed Denizli project connects management, product presentation and coordination within Patak Holdings’ wider portfolio.',
    project: 'denizli-office-showroom',
    category: 'Project stories',
    categorySlug: 'project-stories',
    caption: 'Denizli Office & Showroom, a completed project in the Patak Holdings portfolio.',
    takeaways: [
      'Denizli Office & Showroom is completed.',
      'The project combines office and showroom functions.',
      'It sits within a wider portfolio connected to Miami and Houston.',
    ],
    ctaLabel: 'Explore the Denizli project',
    ctaUrl: '/projects/denizli-office-showroom',
    sections: [
      {
        heading: 'A different role within the property portfolio',
        paragraphs: [
          'Not every project in a real estate portfolio serves the same purpose. A residence is experienced as a home. A warehouse supports operational activity. An office and showroom brings people, coordination and product presentation together. Denizli Office & Showroom represents that third role within Patak Holdings’ completed projects.',
          'The project is in Denizli, Türkiye, and its completed status has been confirmed by the business. It provides a workplace connected with management, product development and production coordination. Understanding those uses gives the building context: it is part of how the wider group works, not simply another image in a list of properties.',
        ],
      },
      {
        heading: 'Why office and showroom functions belong in one story',
        paragraphs: [
          'An office and a showroom have distinct jobs. One supports the exchange of information and the coordination of work; the other helps people encounter and discuss products. Presenting the two together makes the project easier to understand without assuming they are interchangeable spaces.',
          'For a group with textile roots, that relationship is especially relevant to its own narrative. Product presentation belongs alongside conversations about development and coordination. The Denizli project provides a concrete setting for that connection, while its full technical specifications remain matters for the project team to confirm.',
        ],
      },
      {
        heading: 'Connecting the property story with the wider group',
        paragraphs: [
          'Patak Holdings’ website focuses on construction, real estate and leasing. Its group-company context also includes Globaltex Fine Linens and Patak Textile. Denizli Office & Showroom helps explain how these different strands relate: commercial property can support the activities of a wider business group.',
          'That connection should be described precisely. A property story explains the project’s use and place within the portfolio; a textile-company website explains its products and services. Keeping those roles distinct allows visitors to follow the relationship without confusing a building presentation with a product catalog or a property-availability offer.',
        ],
      },
      {
        heading: 'Read Denizli alongside Miami and Houston',
        paragraphs: [
          'The completed portfolio also includes warehouse and showroom projects in Miami and Houston. Together, the three locations show different commercial functions across the United States and Türkiye. Denizli’s office and showroom role complements the warehouse and presentation settings described for the US projects.',
          'The value of that comparison is clarity, not an invented ranking. Each project should be assessed through its confirmed purpose, current imagery and information supplied by the business. The website does not publish unverified floor areas, construction dates or performance claims simply to make one project appear more substantial than another.',
        ],
      },
      {
        heading: 'Look closely, then ask about what matters to you',
        paragraphs: [
          'The Denizli project page brings together its description, photography, project status and story. Start there if you want to understand the completed development. If you need technical information, a discussion about its use or visit arrangements, contact the team with a specific question.',
          'Project publication is a presentation of the portfolio, not a statement that office or showroom space is currently offered for lease. A direct conversation is the appropriate route for operational details. This keeps the public story informative while leaving project-specific matters with the people who can confirm them.',
        ],
        links: [
          { label: 'View Denizli Office & Showroom', url: '/projects/denizli-office-showroom' },
          { label: 'Discover the group companies', url: '/our-companies' },
          {
            label: 'Read about the Miami and Houston projects',
            url: '/posts/miami-houston-commercial-property-portfolio',
          },
        ],
      },
    ],
  },
  {
    slug: 'miami-houston-commercial-property-portfolio',
    title: 'Miami and Houston: Two Commercial Projects, Distinct Roles in One Portfolio',
    excerpt:
      'A closer look at Patak Holdings’ completed warehouse and showroom projects, and the connection between distribution, product presentation and business conversations.',
    project: 'miami-warehouse-showroom',
    category: 'Commercial property',
    categorySlug: 'commercial-property',
    caption:
      'Miami Warehouse & Showroom. The Houston project has its own photography and detail page.',
    takeaways: [
      'Miami and Houston are completed warehouse and showroom projects.',
      'Each location has a distinct place in the commercial portfolio.',
      'A project presentation is not an advertisement of available space.',
    ],
    ctaLabel: 'Explore our commercial projects',
    ctaUrl: '/completed-projects',
    sections: [
      {
        heading: 'Look beyond a shared project name',
        paragraphs: [
          'Miami Warehouse & Showroom and Houston Warehouse & Showroom share a useful description, but each belongs to its own location and project story. Both are completed developments within the Patak Holdings portfolio. Looking at them together explains a commercial focus that combines operational space with opportunities to present products and meet clients.',
          'A warehouse and a showroom serve different purposes. Distribution activity needs a setting for its practical work, while a showroom supports collection discovery and conversation. The project descriptions connect these functions without treating them as identical or making unsupported claims about capacity, efficiency or scale.',
        ],
      },
      {
        heading: 'Miami: logistics and textile presentation',
        paragraphs: [
          'The Miami project is described as a combined logistics and textile presentation space. Its role connects hospitality buyers with collections and supports the group’s relationship with Latin American and Caribbean markets. That is business context for the project, rather than a promise about shipping services, lead times or stock levels.',
          'Use the Miami detail page to review the property presentation and its photography. Questions about current operations, a product consultation or a visit should be directed to the appropriate team. The holdings portfolio explains the space; the relevant group company provides its own product and service information.',
        ],
      },
      {
        heading: 'Houston: distribution and client consultation',
        paragraphs: [
          'The Houston project brings warehouse and showroom functions together in Texas, with a stated focus on serving the Southern United States. Its description connects distribution operations with client product consultations in one setting.',
          'This gives Houston a clear role alongside Miami without requiring the two projects to be presented as copies. Their locations, photography and descriptions are distinct. If you need details beyond the public project information, ask a location-specific question so that the reply relates to the correct property and business activity.',
        ],
      },
      {
        heading: 'A wider commercial-property picture',
        paragraphs: [
          'Denizli Office & Showroom adds another perspective to the portfolio. Its office, development and coordination functions sit alongside the warehouse and presentation roles described for Miami and Houston. The group’s textile background helps connect those uses across different places.',
          'The shared thread is the relationship between property and the activities it supports. A meaningful portfolio tells visitors what each place is for and why it belongs in the wider story. It does not need to invent floor areas, awards, occupancy figures or sustainability credentials to make that relationship understandable.',
        ],
      },
      {
        heading: 'Choose the right next conversation',
        paragraphs: [
          'If you are exploring the group’s real estate activity, begin with the individual project pages and the completed portfolio. If your question concerns a product or service, follow the relevant group-company link. If you want to discuss a commercial property or partnership, state that purpose in the contact form.',
          'A completed-project label confirms development status. It does not mean that the building, or a part of it, is currently available to rent. Separating those two ideas helps visitors understand the portfolio and gives the team a clearer starting point for a useful conversation.',
        ],
        links: [
          { label: 'Miami Warehouse & Showroom', url: '/projects/miami-warehouse-showroom' },
          { label: 'Houston Warehouse & Showroom', url: '/projects/houston-warehouse-showroom' },
          { label: 'Discuss a commercial-property inquiry', url: '/contactus#contact-inquiry' },
        ],
      },
    ],
  },
  {
    slug: 'lavender-dome-hotel-design-concept',
    title: 'Lavender Dome Hotel: Exploring the Idea Behind a Hospitality Concept',
    excerpt:
      'An introduction to the dome architecture and nature-led direction of Lavender Dome Hotel, with a clear distinction between concept imagery and an operating property.',
    project: 'lavender-dome-hotel',
    category: 'Concept design',
    categorySlug: 'concept-design',
    caption:
      'Lavender Dome Hotel concept imagery. This is not a photograph of a completed or operating hotel.',
    takeaways: [
      'Lavender Dome Hotel is a concept project, not an operating hotel.',
      'Dome forms and a connection with nature guide the presentation.',
      'No opening date, bookable rooms or confirmed amenities are announced.',
    ],
    ctaLabel: 'Explore the Lavender concept',
    ctaUrl: '/projects/lavender-dome-hotel',
    sections: [
      {
        heading: 'A future direction within the portfolio',
        paragraphs: [
          'A portfolio can show both work that is complete and ideas that are still being explored. Lavender Dome Hotel belongs to the second category. It is a hospitality concept within Patak Holdings’ future-project presentation, distinct from the completed residences and commercial properties elsewhere on the website.',
          'The project explores dome architecture, a relationship with nature and a distinctive guest-experience direction. These are the themes of the concept presentation. They are not evidence of an operating hotel, a finished development or accommodation that can currently be reserved.',
        ],
      },
      {
        heading: 'Reading the architectural idea',
        paragraphs: [
          'Dome forms give the imagery its recognizable identity. Rather than treating the project name as a complete specification, look at how those forms organize the visual presentation: the relationship between the structures, the surrounding setting and the idea of a place for guests to experience.',
          'This is a way to engage with an architectural direction without assuming every visible detail has become a confirmed project feature. A concept image can introduce a mood, a form or a possible arrangement. It cannot, by itself, establish final materials, room dimensions, services or what a future visitor would be able to book.',
        ],
      },
      {
        heading: 'A connection with nature, expressed as a concept',
        paragraphs: [
          'The project’s stated direction includes a connection with nature. In this presentation, that is a design theme: a way of thinking about the relationship between built form and its setting. The imagery invites visitors to consider that relationship as part of a possible hospitality experience.',
          'It should not be read as an environmental certification or a measured performance claim. The public presentation does not establish energy use, water savings, construction methods or sustainability ratings. Those are specific subjects that would require confirmed project information, rather than conclusions drawn from the appearance of a render.',
        ],
      },
      {
        heading: 'What concept status means for a visitor',
        paragraphs: [
          'Concept status means the project remains in development as an idea. The presentation may evolve. There is no announced opening date, confirmed accommodation inventory or booking availability. Images illustrate the direction being explored rather than documenting a finished hotel.',
          'This distinction matters when browsing different parts of the Patak portfolio. Completed exterior photographs of Baran Townhouses and concept imagery of Lavender answer different questions. One introduces an existing development; the other communicates a future design direction. Clear labels help you understand what you are looking at.',
        ],
      },
      {
        heading: 'Following the project thoughtfully',
        paragraphs: [
          'Begin with the Lavender project page for its current presentation and questions and answers. Future updates should be read as updates to the concept unless a specific development milestone is confirmed. Avoid treating an illustrative image as a timetable or a promise about eventual facilities.',
          'If you have a project-information or partnership question, contact the team and identify Lavender Dome Hotel in your message. This is the appropriate conversation at the concept stage. Accommodation inquiries and reservations are not being accepted for an operating hotel under this presentation.',
        ],
        links: [
          { label: 'View the concept presentation', url: '/projects/lavender-dome-hotel' },
          { label: 'Contact the team about the project', url: '/contactus#contact-inquiry' },
          { label: 'Compare with the completed portfolio', url: '/completed-projects' },
        ],
      },
    ],
  },
]
