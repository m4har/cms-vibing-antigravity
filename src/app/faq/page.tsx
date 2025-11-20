"use client"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from "framer-motion"

export default function FAQPage() {
    const faqs = [
        {
            question: "WHAT IS PRIME PLANETARIUM?",
            answer: "Prime Planetarium is a high-performance content management system designed for minimalist, industrial-grade web applications."
        },
        {
            question: "HOW DO I ACCESS THE CMS?",
            answer: "Access is restricted to authorized personnel. You must initialize a user account via the registration portal and authenticate to gain entry."
        },
        {
            question: "IS THE SYSTEM SECURE?",
            answer: "Yes. We utilize Better-Auth for robust authentication and session management, ensuring data integrity and access control."
        },
        {
            question: "CAN I DEPLOY LOCALLY?",
            answer: "Affirmative. The system is container-ready and can be deployed on any environment supporting Node.js and SQLite."
        }
    ]

    return (
        <div className="container mx-auto px-4 py-16 max-w-3xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-12"
            >
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl font-bold font-mono uppercase tracking-tighter">F.A.Q. PROTOCOLS</h1>
                    <p className="text-muted-foreground font-mono text-sm tracking-widest uppercase">FREQUENTLY ASKED QUESTIONS</p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border border-neutral-800 bg-neutral-900/30 px-4">
                            <AccordionTrigger className="font-mono uppercase tracking-wider text-sm hover:text-primary hover:no-underline">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground font-light leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </motion.div>
        </div>
    )
}
