/* Paths that are not public. An import that resolves fails this check. */
// @ts-expect-error internal folder of a component
import '@polprog/native-ui/components/select/OptionSheet';
// @ts-expect-error internal folder of a primitive
import '@polprog/native-ui/primitives/marquee/useMarquee';
// @ts-expect-error internal folder
import '@polprog/native-ui/utils/index';
// @ts-expect-error built files
import '@polprog/native-ui/dist/index';
// @ts-expect-error sources
import '@polprog/native-ui/src/index';
