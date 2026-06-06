"use client";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import { ChevronDown, PlayCircle } from "lucide-react";

interface CurriculumAccordionProps {
  curriculum: {
    title: string;
    lessons: number;
    duration: string;
  }[];
}

export default function CurriculumAccordion({ curriculum }: CurriculumAccordionProps) {
  return (
    <div>
      {curriculum.map((module, index) => (
        <Accordion 
          key={index} 
          disableGutters 
          elevation={0} 
          sx={{
            border: '1px solid #f3f4f6',
            '&:not(:last-child)': { borderBottom: 0 },
            '&:before': { display: 'none' },
            boxShadow: 'none',
            mb: 1,
            borderRadius: '12px !important',
            overflow: 'hidden',
          }}
        >
          <AccordionSummary
            expandIcon={<ChevronDown className="text-[var(--first-color)]" />}
            sx={{
              backgroundColor: '#f9fafb',
              fontWeight: 600,
              color: '#1f2937',
              fontFamily: 'inherit',
              py: 1,
            }}
          >
            <div className="flex justify-between w-full pr-4 items-center">
              <span>{module.title}</span>
              <span className="text-sm font-normal text-gray-500 hidden sm:block">
                {module.lessons} lectures • {module.duration}
              </span>
            </div>
          </AccordionSummary>
          <AccordionDetails sx={{ backgroundColor: '#fff', borderTop: '1px solid #f3f4f6', py: 3 }}>
            <ul className="space-y-4">
              {[...Array(Math.min(module.lessons, 5))].map((_, i) => (
                <li key={i} className="flex justify-between items-center group cursor-pointer">
                  <div className="flex items-center text-gray-700 group-hover:text-[var(--first-color)] transition-colors">
                    <PlayCircle size={16} className="mr-3 text-gray-400 group-hover:text-[var(--first-color)]" />
                    <span>Video Lecture {i + 1}</span>
                  </div>
                  <span className="text-sm text-gray-400 group-hover:text-[var(--first-color)]">10:00</span>
                </li>
              ))}
              {module.lessons > 5 && (
                <li className="text-sm text-[var(--first-color)] font-medium pt-2 italic">
                  + {module.lessons - 5} more lectures
                </li>
              )}
            </ul>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
