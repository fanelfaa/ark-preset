/** @jsxImportSource react */
import { useRatingGroup } from "@ark-ui/react/rating-group";
import { RatingGroupBase } from "@ark-preset/react";

export default function RatingGroupRootProviderDemo() {
  const ratingGroup = useRatingGroup({ count: 5, defaultValue: 3 });

  return (
    <div>
      <p className="text-sm text-muted-foreground mb-2">RootProvider: {ratingGroup.value}</p>
      <RatingGroupBase.RootProvider value={ratingGroup}>
        <RatingGroupBase.Label>Rate this</RatingGroupBase.Label>
        <RatingGroupBase.Context>
          {(context) => (
            <RatingGroupBase.Control>
              {context.items.map((item) => (
                <RatingGroupBase.Item key={item} index={item}>
                  <RatingGroupBase.ItemContext>
                    {() => (
                      <span className="relative inline-flex items-center justify-center size-5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-full"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="absolute inset-0 size-full opacity-0 group-data-[highlighted]:opacity-100 group-data-[half]:[clip-path:inset(0_50%_0_0)]"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </span>
                    )}
                  </RatingGroupBase.ItemContext>
                </RatingGroupBase.Item>
              ))}
              <RatingGroupBase.HiddenInput />
            </RatingGroupBase.Control>
          )}
        </RatingGroupBase.Context>
      </RatingGroupBase.RootProvider>
    </div>
  );
}
