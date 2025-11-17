type ListData<T> = {
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: {
      count: number;
      total: number;
      per_page: number;
    };
  };
  data: T[];
};

export enum AnimeType {
  TV = "tv",
  MOVIE = "movie",
  OVA = "ova",
  ONA = "ona",
  MUSIC = "music",
  SPECIAL = "special",
  CM = "cm",
  PV = "pv",
  TV_SPECIAL = "tv_special",
}

export enum AnimeStatus {
  AIRING = "airing",
  COMPLETE = "complete",
  UPCOMING = "upcoming",
}

export enum Rating {
  G = "g",
  PG = "pg",
  PG13 = "pg13",
  R17 = "r17",
  R = "r",
  RX = "rx",
  ERR = "err",
}

export type Anime = {
  mal_id: number;
  url: string;
  title: string;
  title_japanese: string;
  type: AnimeType;
  status: string;
  synopsis: string;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
    webp: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  trailer: {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
    images: {
      image_url: string | null;
      small_image_url: string | null;
      medium_image_url: string | null;
      large_image_url: string | null;
      maximum_image_url: string | null;
    };
  };
  licensors: { mal_id: number; type: string; name: string; url: string }[];
  genres: { mal_id: number; type: string; name: string; url: string }[];
  themes: { mal_id: number; type: string; name: string; url: string }[];
  aired: {
    string: string;
  };
  studios: { mal_id: number; type: string; name: string; url: string }[];
  producers: { mal_id: number; type: string; name: string; url: string }[];
  approved: boolean;
  episodes: number;
  rating: string;
  favorites: number;
};

export type AnimeListData = ListData<Anime>;
