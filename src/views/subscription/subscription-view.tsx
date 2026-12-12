import { Heading, VStack, Text, HStack, Button } from "@astryxdesign/core";
import { useAuthProtected } from "../../services/auth/auth-context";
import {
  useCreateSubscription,
  useGetSubscription,
} from "../../services/api/subscription";
import { formatStdDate } from "../../common/helpers";

const SubscriptionView = () => {
  useAuthProtected();

  const { data: subscription } = useGetSubscription();

  const subscribeSuccess = (data) => {
    const invoiceUrl = data.invoice_url;
    window.location.replace(invoiceUrl);
  };

  const subscribeMutation = useCreateSubscription(subscribeSuccess, () => {});

  const subscribeClicked = () => {
    subscribeMutation.mutate();
  };

  return (
    <VStack gap={4} padding={6}>
      <Heading level={2}>Subscription</Heading>
      {subscription !== undefined &&
      Object.keys(subscription).length !== 0 &&
      subscription.subscription_status === "active" ? (
        <>
          <Heading level={2}>{subscription.subscription_plan.name}</Heading>
          <hr className="my-1 border-t border-gray-300 dark:border-gray-700" />
          <HStack gap={6}>
            <div className="border-l border-gray-300 dark:border-gray-700">
              <VStack>
                <Text type="large" className="mb-1">
                  Started
                </Text>
                <Text>
                  {formatStdDate(subscription.subscription_start_date)}
                </Text>
              </VStack>
            </div>
            <div className="border-l border-gray-300 dark:border-gray-700">
              <VStack>
                <Text type="large" className="mb-1">
                  Current Biling Start
                </Text>
                <Text>{formatStdDate(subscription.current_period_start)}</Text>
              </VStack>
            </div>
            <div className="border-l border-gray-300 dark:border-gray-700">
              <VStack>
                <Text type="large" className="mb-1">
                  Current Biling End
                </Text>
                <Text>{formatStdDate(subscription.current_period_end)}</Text>
              </VStack>
            </div>
          </HStack>
        </>
      ) : (
        <>
          <HStack hAlign="between">
            <Heading level={3}>No Subscription</Heading>
            <Button label="Subscribe" onClick={subscribeClicked} />
          </HStack>
          <hr className="my-1 border-t border-gray-300 dark:border-gray-700" />
        </>
      )}
    </VStack>
  );
};

export default SubscriptionView;
