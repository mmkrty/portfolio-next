import SmartLink from "./SmartLink";

const BASE_CLASSES =
  "inline-block text-primary_yellow font-fira py-4 px-6 border rounded-sm border-primary_yellow hover:bg-primary_yellow hover:bg-opacity-20 transition-all ease-in-out duration-300";

function LinkButton({ href = "#", children, className = "", ...props }) {
  const combinedClasses = `${BASE_CLASSES} ${className}`.trim();

  return (
    <SmartLink href={href} className={combinedClasses} {...props}>
      {children}
    </SmartLink>
  );
}

export default LinkButton;
