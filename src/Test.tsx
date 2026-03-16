import * as stylex from "@stylexjs/stylex";
import { colors } from "./stylex/tokens.stylex";

const styles = stylex.create({
  container: {
    borderColor: colors.lineColor,
    borderRadius: 6,
    borderStyle: "solid",
    borderWidth: 1,
    paddingInline: 12,
    alignItems: "center",
    backgroundColor: colors.background,
    color: colors.secondaryText,
    display: "flex",
    justifyContent: "center",
    height: 40,
  },
});

export function Test() {
  console.log(stylex.props(styles.container));
  return <div {...stylex.props(styles.container)}>Test</div>;
}
