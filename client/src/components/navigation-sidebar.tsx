import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Create a table of contents based on "The Communist Manifesto" content
const createTableOfContents = () => {
  const tableOfContents: Array<{ id: string; title: string; level: number }> = [
    { id: "section-1", title: "Section 1: Bourgeois and Proletarians", level: 0 },
    { id: "section-2", title: "Section 2: Global Expansion of Capitalism", level: 0 },
    { id: "section-3", title: "Section 3: The Proletariat and Industrial Labor", level: 0 },
    { id: "section-4", title: "Section 4: Revolutionary Class Formation", level: 0 },
    { id: "section-5", title: "Section 5: Proletariat vs Other Classes", level: 0 },
    { id: "section-6", title: "Section 6: Communists and the Working Class", level: 0 },
    { id: "section-7", title: "Section 7: Communist Theory and Practice", level: 0 },
    { id: "section-8", title: "Section 8: Socialist and Communist Literature", level: 0 },
    { id: "section-9", title: "Section 9: Opposition Parties and Communists", level: 0 },
    { id: "section-10", title: "Section 10: Revolutionary Strategy", level: 0 }
  ];
  
  return tableOfContents;
};

const tableOfContents = createTableOfContents();



export default function NavigationSidebar() {
  const handleNavClick = (id: string) => {
    console.log(`Clicking navigation item: ${id}`);
    
    // First try to find exact ID match
    let element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    // If not found, try to find the content by searching text
    if (!element) {
      const titleMap: { [key: string]: string } = {
        "section-1": "A spectre is haunting Europe-the spectre of Communism",
        "section-2": "The need of a constantly expanding market for its products chases the bourgeoisie",
        "section-3": "Owing to the extensive use of machinery and to division of labour",
        "section-4": "Finally, in times when the class struggle nears the decisive hour",
        "section-5": "Hitherto, every form of society has been based",
        "section-6": "In what relation do the Communists stand to the proletarians as a whole",
        "section-7": "The theoretical conclusions of the Communists are in no way based",
        "section-8": "The Socialist and Communist literature of France",
        "section-9": "In what relation do the Communists stand to the various existing opposition parties",
        "section-10": "The Communists disdain to conceal their views and aims"
      };
      
      const searchText = titleMap[id];
      console.log(`Searching for text: ${searchText}`);
      
      if (searchText) {
        // Find all elements containing this text in the document content area
        const contentArea = document.querySelector('[data-document-content]');
        if (contentArea) {
          const allElements = contentArea.querySelectorAll('h1, h2, h3, h4, h5, h6, p');
          for (let i = 0; i < allElements.length; i++) {
            const el = allElements[i];
            const textContent = el.textContent || '';
            
            // Skip table of contents sections - look for actual lecture content
            // We want to skip the TOC entries and find the actual lecture headings/content
            if (textContent.includes(searchText) && 
                !textContent.includes('Table of Contents') && 
                !el.closest('.table-of-contents') &&
                // Skip short entries that are likely table of contents
                textContent.length > 100) {
              element = el as HTMLElement;
              console.log(`Found element by text search: ${el.tagName} - ${textContent.substring(0, 50)}...`);
              break;
            }
          }
        }
      }
    }
    
    if (element) {
      console.log(`Scrolling to element: ${element.tagName}#${element.id || 'no-id'}`);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Add a temporary highlight to show the user where they landed
      element.style.backgroundColor = '#fef3c7';
      setTimeout(() => {
        element.style.backgroundColor = '';
      }, 2000);
    } else {
      console.log(`No element found for navigation ID: ${id}`);
    }
  };

  return (
    <aside className="w-48 bg-card shadow-sm border-r border-border sticky top-16 h-[calc(100vh-160px)]">
      <div className="p-3 h-full flex flex-col">
        <h3 className="font-inter font-semibold text-sm text-foreground mb-3 flex-shrink-0">
          Table of Contents
        </h3>
        <ScrollArea className="flex-1 h-full">
          <div className="pr-2">
            <nav className="space-y-1">
              {tableOfContents.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => handleNavClick(entry.id)}
                  className={`block w-full text-left px-2 py-1.5 text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded transition-colors font-normal ${
                    entry.level === 0 ? 'text-slate-800 dark:text-slate-200' : 
                    entry.level === 1 ? 'pl-4 text-slate-700 dark:text-slate-300' : 
                    'pl-6 text-slate-700 dark:text-slate-300'
                  }`}
                  title={entry.title}
                >
                  <span className="block text-xs leading-tight whitespace-normal">
                    {entry.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
