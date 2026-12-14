// ================================================================
//  📦 Pro Features Data Array — Maintain all pro features here
//  Each feature includes:
//    - title        : Feature title
//    - description  : Feature description
//    - sinceVersion : Version when support started (e.g. "v2.1.0")
//    - media        : List of images or videos (array)
//      Each item: { type: 'image' | 'video', url: '...', poster?: '...' }
// ================================================================
const features = [
  {
    id: 31,
    title: "Sibling Node Alignment",
    sinceVersion: "v0.2.21",
    description:
      "1. On the edit page, in the right settings sidebar, you can click to enable the sibling node alignment feature. This setting takes effect for all mind map files; 2. Once enabled, nodes at the same level will have consistent widths; 3. You can set the initial node width in the settings; 4. After adding or editing nodes, the widths will not automatically align; you need to click the canvas right-click menu - Sibling Node Alignment; 5. You can drag to adjust node width, and it will automatically align after dragging; 5. If alignment is not needed, you can click the canvas right-click menu to remove all custom node widths with one click;",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.21/1.gif?v=1",
      },
    ],
  },
  {
    id: 30,
    title: "Export as High-Definition PDF File",
    sinceVersion: "v0.2.21",
    description:
      "1. Supports exporting as high-definition PDF files, with the PDF size matching the actual size of the mind map; 2. Paginated export is not supported;",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.21/2.gif?v=1",
      },
      {
        type: "image",
        url: "./assets/images/0.2.21/3.gif?v=1",
      },
    ],
  },
  {
    id: 29,
    title: "Brainstorming Mode",
    sinceVersion: "v0.2.13",
    description:
      "The number of ideas in the brainstorming mode is unlimited, and the non version can add up to 5 ideas at the same time.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.13/1.gif",
      },
    ],
  },
  {
    id: 28,
    title: "Color Picker",
    sinceVersion: "v0.2.11",
    description:
      "1.Support using more color schemes: gradient color, traditional Chinese color, and so on.<br/>2.Support using color picker.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.11/2.gif",
      },
    ],
  },
  {
    id: 27,
    title: "Node Tag",
    sinceVersion: "v0.2.11",
    description:
      "1.Support adding node tags in the dialog window.<br/>2.Support recording up to 20 tags.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.11/3.gif",
      },
    ],
  },
  {
    id: 26,
    title: "Node Description",
    sinceVersion: "v0.2.11",
    description:
      "Support adding node description.<br/>Entry: Right-click menu of the node.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.11/1.gif",
      },
    ],
  },
  {
    id: 25,
    title: "Hand-drawn Style",
    sinceVersion: "v0.2.10",
    description:
      "Support enabling hand-drawn style, node lines, node shapes, and node borders will be hand-drawn style.<br/>Entry: Sidebar - Settings.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.10/2.gif",
      },
    ],
  },
  {
    id: 24,
    title: "Support switching independent structures in the free node tree",
    sinceVersion: "v0.2.10",
    description:
      "Support switching independent structures in the free node tree.<br/>Entry: Right-click menu of the root node.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.10/1.gif",
      },
    ],
  },
  {
    id: 23,
    title: "Rainbow Theme",
    sinceVersion: "v0.2.8",
    description: "Pro version can use most of the rainbow themes.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.8/1.gif",
      },
    ],
  },
  {
    id: 22,
    title: "Node Mark",
    sinceVersion: "v0.2.7",
    description:
      "Add mark to node, dialog form, can drag and drop to adjust position, can add text.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.7/1.gif",
      },
    ],
  },
  {
    id: 21,
    title: "Number Node Text",
    sinceVersion: "v0.2.6",
    description:
      "Add number to node text, number will increment row by row, and update when text is modified.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.6/1.gif",
      },
    ],
  },
  {
    id: 20,
    title: "Support importing and exporting OPML format",
    sinceVersion: "v0.2.5",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.5/1.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.5/2.png",
      },
    ],
  },
  {
    id: 19,
    title: "Support entering a specific node",
    sinceVersion: "v0.2.4",
    description:
      "1. Activate a node, then click the 'Enter Specific Node' option in the context menu to enter the node. <br/>2. Currently, only single-level nodes are supported. <br/>3. Click the 'Exit' button in the top toolbar to exit the node.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.4/1.gif",
      },
    ],
  },
  {
    id: 1,
    title: "Export to Excel, Freemind, JPG, Mermaid, HTML",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_11-24-02.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_11-26-04.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_11-25-24.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_11-26-15.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_11-29-22.png",
      },
    ],
  },
  {
    id: 2,
    title: "Clickable hyperlinks in exported PDF node labels",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_13-37-45.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/1.gif",
      },
    ],
  },
  {
    id: 3,
    title: "Import from xlsx and Freemind file formats",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/2.gif",
      },
    ],
  },
  {
    id: 4,
    title: "Import by pasting Markdown or plain text content",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/3.gif",
      },
    ],
  },
  {
    id: 5,
    title: "Import as child nodes of the currently active node",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/4.gif",
      },
    ],
  },
  {
    id: 6,
    title: "Fill-in-the-blank mode",
    sinceVersion: "v0.2.1",
    description:
      "Two ways: Fill-in-the-blank mode in presentation mode, or enter directly from the canvas right-click menu.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/5.gif",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/6.gif",
      },
    ],
  },
  {
    id: 7,
    title: "Exclusive layouts",
    sinceVersion: "v0.2.1",
    description:
      "Pro version supports additional layouts: Table, Timeline, Fishbone.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-14-00.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-14-23.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-14-39.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-15-01.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-15-14.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-15-25.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-15-36.png",
      },
    ],
  },
  {
    id: 8,
    title: "Add tags/labels to nodes",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/7.gif",
      },
    ],
  },
  {
    id: 9,
    title: "One-click node numbering",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/8.gif",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-21-39.png",
      },
    ],
  },
  {
    id: 10,
    title: "Add todo/checkbox to nodes",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/9.gif",
      },
    ],
  },
  {
    id: 11,
    title: "Hide node text",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/10.gif",
      },
    ],
  },
  {
    id: 12,
    title: "Dashed flowing effect on connecting lines",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/11.gif",
      },
    ],
  },
  {
    id: 13,
    title: "Exclusive node shapes",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-28-22.png",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/Snipaste_2026-06-23_15-31-07.png",
      },
    ],
  },
  {
    id: 14,
    title: "Node border styling without including child nodes",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/12.gif",
      },
    ],
  },
  {
    id: 15,
    title: "Momentum/inertia effect when dragging the canvas",
    sinceVersion: "v0.2.1",
    description: "",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/13.gif",
      },
    ],
  },
  {
    id: 16,
    title: "Inline editing via smm code blocks",
    sinceVersion: "v0.2.1",
    description:
      "1. Supports embedding code blocks in <code>smm</code> format — once embedded, they can be converted to mind map view for editing.<br/>2. Only basic editing capabilities are supported: text editing (with rich text toolbar), keyboard shortcuts, and mouse operations.<br/>3. Two action icons at the bottom-right of the edit view: return to root node, and fit to canvas.<br/>4. After editing, clicking elsewhere in the document automatically updates the code block source data.<br/>5. Supports setting the initial height of embedded code blocks in settings.<br/>6. Supports dragging to adjust the height.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/14.gif",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/15.gif",
      },
    ],
  },
  {
    id: 17,
    title: "Extend available fonts for mind maps",
    sinceVersion: "v0.2.1",
    description:
      "1. Manage fonts in settings.<br/>2. Newly added fonts will appear in all font selectors within the mind map.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/16.gif",
      },
      {
        type: "image",
        url: "./assets/images/0.2.1/17.gif",
      },
    ],
  },
  {
    id: 18,
    title: "Preview as mind map in a new tab",
    sinceVersion: "v0.2.1",
    description:
      "When opening a Markdown file, click the more button in the top-right corner and select [Preview as mind map in new tab] — this opens the current file in a new tab and previews it as a mind map.<br/>When the Markdown file is modified, the previewed mind map updates automatically.",
    media: [
      {
        type: "image",
        url: "./assets/images/0.2.1/18.gif",
      },
    ],
  },
];
