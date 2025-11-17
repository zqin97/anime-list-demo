import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "~/components/ui/input-group";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import {
  ChevronFirstIcon,
  ChevronLastIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Search,
  VideoOff,
  X,
} from "lucide-react";
import { useId, useMemo, useState } from "react";
import { useDebounce } from "~/hooks/debounce";
import { useGetAnimeListBySearchQuery } from "~/services/anime";
import { object, string, number, boolean } from "yup";
import { Controller, useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { AnimeStatus, AnimeType, Rating } from "~/services/types";
import { cn, objectToURLSearchParams } from "~/lib/utils";
import { Spinner } from "~/components/ui/spinner";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "~/components/ui/empty";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "~/components/ui/pagination";
import { Label } from "@radix-ui/react-dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { SkeletonAnimeListCard } from "./skeleton-anime-list-card";
import { Input } from "~/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Switch } from "~/components/ui/switch";

const schema = object({
  q: string().optional(),
  page: number().optional(),
  limit: number().optional(),
  type: string().oneOf(Object.values(AnimeType)).optional(),
  rating: string().oneOf(Object.values(Rating)).optional(),
  status: string().oneOf(Object.values(AnimeStatus)).optional(),
  sfw: boolean().optional(),
});

export function Homepage() {
  let navigate = useNavigate();
  const id = useId();
  const form = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      q: "",
      limit: 5,
      page: 1,
      type: undefined,
      rating: undefined,
      status: undefined,
      sfw: false,
    },
  });

  const q = form.watch("q");
  const currentPage = form.watch("page");
  const limit = form.watch("limit");
  const filters = useWatch({
    control: form.control,
    name: ["type", "status", "sfw", "rating"],
  });
  const debouncedQ = useDebounce(q, 250);
  const [inputPage, setInputPage] = useState(currentPage);
  const [formData, setFormData] = useState(form.getValues());

  useMemo(() => {
    const page = debouncedQ !== formData.q ? 1 : currentPage;
    const values = {
      ...form.getValues(),
      q: debouncedQ,
      page,
    };
    setFormData(values);
    form.setValue("page", page);
    if (page === 1) setInputPage(1);
  }, [debouncedQ, currentPage, limit, filters]);

  const { data: list, isFetching } = useGetAnimeListBySearchQuery(
    objectToURLSearchParams(formData).toString()
  );

  return (
    <main className="flex flex-col gap-y-4 lg:flex-row min-h-screen justify-center py-12 px-16 lg:gap-x-4 2xl:gap-x-16">
      <form
        id="form-anime-list"
        className="flex flex-col gap-4 w-full lg:max-w-[350px]"
      >
        <Controller
          name="q"
          control={form.control}
          render={({ field }) => (
            <Field>
              <InputGroup>
                <InputGroupInput
                  {...field}
                  placeholder="Search..."
                  disabled={isFetching}
                />
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">
                  {isFetching && list?.pagination ? (
                    <Spinner />
                  ) : (
                    `${list?.pagination?.items.total ?? 0} Results`
                  )}
                </InputGroupAddon>
                {!isFetching && q && q.length > 0 && (
                  <InputGroupAddon
                    className="cursor-pointer"
                    align="inline-end"
                    onClick={() => {
                      form.setValue("q", "");
                      setInputPage(1);
                    }}
                  >
                    <X />
                  </InputGroupAddon>
                )}
              </InputGroup>
            </Field>
          )}
        />
        <div className="border rounded-lg p-4">
          <FieldGroup className="flex flex-col">
            <Controller
              name="type"
              control={form.control}
              render={({ field: { value, onChange } }) => (
                <Field
                  className="grid grid-cols-[0.3fr_2fr] gap-8 items-start"
                  orientation={"horizontal"}
                >
                  <FieldLabel className="font-bold text-sm">Type</FieldLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.values(AnimeType).map((type, index) => (
                      <Badge
                        key={`type-option-${index}`}
                        variant={
                          value && value.toString() === type
                            ? "default"
                            : "secondary"
                        }
                        className="hover:opacity-30 cursor-pointer"
                        onClick={() =>
                          onChange(value === type ? undefined : type)
                        }
                      >
                        {type.replace(/_/g, " ")}
                      </Badge>
                    ))}
                  </div>
                </Field>
              )}
            />
            <Controller
              name="rating"
              control={form.control}
              render={({ field: { value, onChange } }) => (
                <Field
                  className="grid grid-cols-[0.3fr_2fr] gap-8 items-start"
                  orientation={"horizontal"}
                >
                  <FieldLabel className="font-bold text-sm">Rating</FieldLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.values(Rating).map((rate, index) => (
                      <Badge
                        key={`rating-option-${index}`}
                        variant={
                          value && value.toString() === rate
                            ? "default"
                            : "secondary"
                        }
                        className="hover:opacity-30 cursor-pointer"
                        onClick={() =>
                          onChange(value === rate ? undefined : rate)
                        }
                      >
                        {rate}
                      </Badge>
                    ))}
                  </div>
                </Field>
              )}
            />
            <Controller
              name="status"
              control={form.control}
              render={({ field: { value, onChange } }) => (
                <Field
                  className="grid grid-cols-[0.3fr_2fr] gap-8 items-start"
                  orientation={"horizontal"}
                >
                  <FieldLabel className="font-bold text-sm">Status</FieldLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.values(AnimeStatus).map((status, index) => (
                      <Badge
                        key={`rating-option-${index}`}
                        variant={
                          value && value.toString() === status
                            ? "default"
                            : "secondary"
                        }
                        className="hover:opacity-30 cursor-pointer"
                        onClick={() =>
                          onChange(value === status ? undefined : status)
                        }
                      >
                        {status}
                      </Badge>
                    ))}
                  </div>
                </Field>
              )}
            />
            <Controller
              name="sfw"
              control={form.control}
              render={({ field }) => (
                <Field
                  className="grid grid-cols-[0.3fr_2fr] gap-8 items-start"
                  orientation={"horizontal"}
                >
                  <FieldLabel className="font-bold text-sm">SFW</FieldLabel>
                  <Switch
                    name={field.name}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </Field>
              )}
            />
          </FieldGroup>
        </div>
      </form>

      <div className="flex-1 flex flex-col gap-y-4 items-center max-w-6xl">
        {isFetching ? (
          <>
            {Array.from({ length: limit! }, (_, i) => {
              return (
                <SkeletonAnimeListCard key={`skeleton-anime-list-card-${i}`} />
              );
            })}
          </>
        ) : list && list.data && list.data.length > 0 ? (
          list.data.map((anime) => (
            <div
              key={`anime.${anime.mal_id}`}
              className="flex flex-row gap-4 p-4 border rounded-lg w-full"
            >
              <img
                loading="lazy"
                src={anime.images.jpg.image_url}
                alt={anime.title}
                className="h-[260px] w-44 rounded-lg"
              />
              <div className="flex flex-col gap-2 lg:gap-0 flex-1 justify-between">
                <h5 className="text-xl font-bold mb-2">{anime.title}</h5>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="video_detail_info">
                    <span className="text-gray-500">Type:</span>
                    &#9;{anime.type}
                  </div>
                  <div className="video_detail_info">
                    <span className="text-gray-500">Original Name:</span>
                    &#9;{anime.title_japanese}
                  </div>
                  <div className="video_detail_info">
                    <span className="text-gray-500">Status:</span>
                    &#9;{anime.status}
                  </div>
                  <div className="video_detail_info">
                    <span className="text-gray-500">Aired:</span>
                    &#9;{anime.aired.string}
                  </div>
                  <div className="video_detail_info">
                    <span className="text-gray-500">Genres:</span>
                    &#9;{anime.genres.map((genre) => genre.name).join(", ")}
                  </div>
                  <div className="video_detail_info">
                    <span className="text-gray-500">Studio:</span>
                    &#9;{anime.studios.map((studio) => studio.name).join(", ")}
                  </div>
                  <div className="text-sm lg:col-span-2 leading-[18px] line-clamp-4">
                    <span className="text-gray-500">Synopsis:</span>
                    &#9;{anime.synopsis}
                  </div>
                </div>
                <Button onClick={() => navigate(`/${anime.mal_id}`)}>
                  Details
                </Button>
              </div>
            </div>
          ))
        ) : (
          <Empty className="w-full from-muted/50 to-background h-full bg-gradient-to-b from-30%">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <VideoOff />
              </EmptyMedia>
              <EmptyTitle>No Match Results</EmptyTitle>
              <EmptyDescription>
                Your search didn&apos;t return any results. Please try again
                with different keywords.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}

        {/* Pagination Controls */}
        {!isFetching &&
          list &&
          list.pagination &&
          list.pagination.last_visible_page > 1 && (
            <div className="flex w-full flex-wrap items-center justify-between gap-6 max-sm:justify-center text-sm font-medium">
              <div className="text-muted-foreground flex grow items-center whitespace-nowrap max-sm:justify-center text-sm font-medium">
                <p
                  className="text-muted-foreground text-sm whitespace-nowrap"
                  aria-live="polite"
                >
                  Showing{" "}
                  <span className="text-foreground">
                    {(currentPage! - 1) * limit! + 1}
                  </span>{" "}
                  to{" "}
                  <span className="text-foreground">
                    {Math.min(
                      currentPage! * limit!,
                      list.pagination.items.total
                    )}
                  </span>{" "}
                  of{" "}
                  <span className="text-foreground">
                    {list.pagination.items.total}
                  </span>{" "}
                  results
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <Label>Rows per page</Label>
                <Select
                  defaultValue={limit!.toString()}
                  onValueChange={(value) =>
                    form.setValue("limit", Number(value))
                  }
                >
                  <SelectTrigger id={id} className="w-fit whitespace-nowrap">
                    <SelectValue placeholder="Select number of results" />
                  </SelectTrigger>
                  <SelectContent className="[&_*[role=option]]:pr-8 [&_*[role=option]]:pl-2 [&_*[role=option]>span]:right-2 [&_*[role=option]>span]:left-auto">
                    {[5, 10, 15, 20, 25].map((num) => (
                      <SelectItem
                        key={`select-limit-${num}`}
                        value={num.toString()}
                      >
                        {num}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Pagination className="w-fit max-sm:mx-0">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationLink
                      aria-label="Go to first page"
                      size="icon"
                      className={cn([
                        "rounded-full",
                        currentPage! <= 1 && "pointer-events-none opacity-50",
                      ])}
                      aria-disabled={currentPage === 1}
                      onClick={() => {
                        form.setValue("page", 1);
                        setInputPage(1);
                      }}
                    >
                      <ChevronFirstIcon className="h-4 w-4" />
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink
                      aria-label="Go to previous page"
                      size="icon"
                      className={cn([
                        "rounded-full",
                        currentPage! <= 1 && "pointer-events-none opacity-50",
                      ])}
                      aria-disabled={currentPage === 1}
                      onClick={() => {
                        form.setValue("page", currentPage! - 1);
                        setInputPage(currentPage! - 1);
                      }}
                    >
                      <ChevronLeftIcon className="h-4 w-4" />
                    </PaginationLink>
                  </PaginationItem>
                  <div className="text-muted-foreground flex flex-row gap-1 items-center whitespace-nowrap max-sm:justify-center text-sm font-medium">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Input
                          className="p-0 text-center text-foreground"
                          value={inputPage}
                          style={{
                            width: `${list.pagination.last_visible_page.toString().length + 1}ch`,
                          }}
                          onChange={(e) =>
                            setInputPage(
                              Math.min(
                                list.pagination.last_visible_page,
                                Math.max(1, Number(e.target.value))
                              )
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              form.setValue("page", Number(inputPage));
                            }
                          }}
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Hit Enter to go to page</p>
                      </TooltipContent>
                    </Tooltip>

                    <p
                      className="text-muted-foreground text-sm whitespace-nowrap"
                      aria-live="polite"
                    >
                      of{" "}
                      <span className="text-foreground">
                        {list.pagination.last_visible_page}
                      </span>
                    </p>
                  </div>
                  <PaginationItem>
                    <PaginationLink
                      aria-label="Go to next page"
                      size="icon"
                      className={cn([
                        "rounded-full",
                        currentPage! >= list.pagination.last_visible_page &&
                          "pointer-events-none opacity-50",
                      ])}
                      aria-disabled={
                        currentPage === list.pagination.last_visible_page
                      }
                      onClick={() => {
                        form.setValue("page", currentPage! + 1);
                        setInputPage(currentPage! + 1);
                      }}
                    >
                      <ChevronRightIcon className="h-4 w-4" />
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink
                      aria-label="Go to last page"
                      size="icon"
                      className={cn([
                        "rounded-full",
                        currentPage! >= list.pagination.last_visible_page &&
                          "pointer-events-none opacity-50",
                      ])}
                      aria-disabled={
                        currentPage === list.pagination.last_visible_page
                      }
                      onClick={() => {
                        form.setValue(
                          "page",
                          list.pagination.last_visible_page
                        );
                        setInputPage(list.pagination.last_visible_page);
                      }}
                    >
                      <ChevronLastIcon className="h-4 w-4" />
                    </PaginationLink>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
      </div>
    </main>
  );
}
