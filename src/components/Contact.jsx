import Container from "./layouts/Container";
import Heading from "./layouts/Heading";
import ContactForm from "./layouts/ContactForm";
import ContactInfoLink from "./layouts/ContactInfoLink";

const Contact = () => {
  return (
    <section id="contact" className="bg-primary z-50">
      <Container className="resTopBottomPadding sm:!pt-[110px] sm:!pb-18  px-4 xl:px-0">
        <div className="relative">
          <Heading
            title={"Get In Touch"}
            className={
              "text-center text-secondary "
            }
          />
        </div>
        <div className=" flex justify-center">
          <p className="mt-4 mb-16 text-white/80 w-[260px] sm:w-auto max-w-[736px] font-medium text-4xl text-center">
            <h2 className="mb-4">Let's Build Something</h2>
            <h2 className="text-secondary">Amazing Together</h2>
          </p>
        </div>
        <div className="flex flex-col-reverse  sm:flex-row sm:justify-between gap-x-12">
          <ContactInfoLink />
          <ContactForm />
        </div>
        <p className="text-[14px] flex justify-center items-center gap-1  sm:gap-x-2 sm:text-base font-normal leading-6 text-white/80 sm:mt-12.5 mt-9">
          <span className="text-xl"> © </span>
          2025 All Rights Resereved by Moumita
        </p>
      </Container>
    </section>
  );
};

export default Contact;
