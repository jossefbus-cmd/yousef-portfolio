export type CodedLogoStrokeKind = "outline" | "brain" | "tree" | "detail";

export type CodedLogoStroke = {
  d: string;
  kind: CodedLogoStrokeKind;
};
