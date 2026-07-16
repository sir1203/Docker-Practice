FROM python:3.9-slim

WORKDIR /app


RUN apt-get update \ 
	&& apt-get upgrade -y \ 
	&& apt install -y gcc default-libmysqlclient-dev pkg-config \ 
	&& rm -rf /var/lib/apt/lists/*

COPY requirements.txt .

RUN pip install --no-cache-dir  -r requirements.txt
RUN pip install mysqlclient

COPY . .

CMD ["python", "app.py"]
