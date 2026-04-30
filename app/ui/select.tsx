import { clientEntry, css } from "remix/ui";
import { Option, Select } from "remix/ui/select";
import { theme } from "remix/ui/theme";
import { Button } from "remix/ui/button";
import { sectionStyle } from "./section.ts";

export const SelectSection = clientEntry(
    "/assets/app/ui/select.tsx#SelectSection",
    function SelectSection() {
        return () => (
            <section mix={sectionStyle}>
                <h2>Select</h2>
                <form
                    method="post"
                    mix={css({
                        display: "flex",
                        flexDirection: "column",
                        gap: theme.space.md,
                        alignItems: "flex-start",
                    })}
                >
                    <div
                        mix={css({
                            display: "flex",
                            flexDirection: "column",
                            gap: theme.space.xs,
                            fontSize: theme.fontSize.sm,
                            color: theme.colors.text.secondary,
                        })}
                    >
                        <label for="select-framework">Favorite framework</label>
                        <span mix={css({ width: "220px" })}>
                            <Select
                                id="select-framework"
                                name="framework"
                                defaultLabel="Pick one"
                                defaultValue="remix"
                            >
                                <Option value="remix" label="Remix" />
                                <Option value="react" label="React" />
                                <Option value="vue" label="Vue" />
                                <Option value="svelte" label="Svelte" />
                                <Option value="solid" label="Solid" />
                            </Select>
                        </span>
                    </div>
                    <Button tone="primary" type="submit">
                        Save
                    </Button>
                </form>
            </section>
        );
    },
);
