import { Accordion, AccordionItem } from "@heroui/accordion";

export default function AccordionComp() {
  return (
    <Accordion variant="splitted">
      <AccordionItem
        key="1"
        aria-label="How easy is it to customize this template"
        title="How easy is it to customize this template"
        className="space-y-4 rounded-2xl bg-white px-8 text-start text-sm font-semibold xl:text-xl"
      >
        <p className="text-xl font-normal text-gray-500 xl:text-2xl">
          This template is built for flexibility. You can easily change colors,
          fonts, layouts, and content to match your brand with just a few
          clicks—no coding needed.
        </p>
      </AccordionItem>
      <AccordionItem
        key="2"
        aria-label="Is the template mobile-responsive?"
        title="Is the template mobile-responsive?"
        className="space-y-4 rounded-2xl bg-white px-8 text-start text-sm font-semibold xl:text-xl"
      >
        <p className="text-xl font-normal text-gray-500 xl:text-2xl">
          Absolutely! The template is fully responsive and optimized for all
          devices, ensuring a seamless experience for your users on mobile,
          tablet, or desktop.
        </p>
      </AccordionItem>
      <AccordionItem
        key="3"
        aria-label="What if I need help customizing the template?"
        title="What if I need help customizing the template?"
        className="space-y-4 rounded-2xl bg-white px-8 text-start text-sm font-semibold xl:text-xl"
      >
        <p className="text-xl font-normal text-gray-500 xl:text-2xl">
          We’ve got you covered! The template comes with detailed documentation,
          and our support team is always ready to assist you with any
          customization questions.
        </p>
      </AccordionItem>
    </Accordion>
  );
}
