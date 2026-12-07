"""请求 / 响应数据模型。"""
from pydantic import BaseModel, Field

from config import JD_MAX_LENGTH


class MatchMeta(BaseModel):
    company: str = ""
    role: str = ""
    name: str = ""


class MatchRequest(BaseModel):
    jd: str = Field(..., min_length=20, max_length=JD_MAX_LENGTH)
    meta: MatchMeta = Field(default_factory=MatchMeta)


class Dimension(BaseModel):
    key: str
    label: str
    score: int = Field(ge=0, le=100)


class MatchResponse(BaseModel):
    overall: int = Field(ge=0, le=100)
    verdict: str
    dimensions: list[Dimension]
    message: str


class ViewsResponse(BaseModel):
    views: int
