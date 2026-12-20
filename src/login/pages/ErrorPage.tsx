import { Text } from "@chakra-ui/react";
import type { PageProps } from "keycloakify/login/pages/PageProps";

import Link from "src/lib/components/core/Link";
import { useCoursemologyUrls } from "src/lib/components/hooks/useCoursemologyUrls";

import Widget from "../components/Widget";
import type { I18n } from "../i18n";
import type { KcContext } from "../KcContext";

const ErrorPage = (
  props: PageProps<Extract<KcContext, { pageId: "error.ftl" }>, I18n>,
) => {
  const { kcContext, i18n, doUseDefaultCss, Template } = props;
  const { homeUrl, resendConfirmationEmailUrl } = useCoursemologyUrls(
    kcContext.client?.baseUrl,
  );
  const { msg, msgStr } = i18n;

  // The sign-in flow's "Deny access" step stops users whose email
  // Coursemology hasn't confirmed, with the emailNotVerified message.
  // Show them what login-verify-email.ftl used to.
  if (kcContext.message?.summary === msgStr("emailNotVerified")) {
    return (
      <Template
        kcContext={kcContext}
        headerNode={msg("emailVerifyTitle")}
        displayMessage={false}
        i18n={i18n}
        doUseDefaultCss={doUseDefaultCss}
      >
        <Widget.Body>
          <Text className="mb-4" color="text.secondary">
            {msg("emailNotVerified")}
          </Text>
        </Widget.Body>
        <Widget.Foot className="flex flex-col">
          <div className="flex flex-col items-start space-y-3">
            <Link
              textDecoration="underline"
              color="blue.500"
              url={resendConfirmationEmailUrl}
            >
              <Text>{msg("resendConfirmationEmail")}</Text>
            </Link>
          </div>
        </Widget.Foot>
      </Template>
    );
  }

  return (
    <Template
      kcContext={kcContext}
      headerNode={msg("errorTitle")}
      i18n={i18n}
      doUseDefaultCss={doUseDefaultCss}
    >
      <Widget.Foot>
        <Link textDecoration="underline" color="blue.500" url={homeUrl}>
          <Text>{msg("backToApplication")}</Text>
        </Link>
      </Widget.Foot>
    </Template>
  );
};

export default ErrorPage;
