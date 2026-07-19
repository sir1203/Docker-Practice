FROM python:3.11

WORKDIR /app

COPY requirements.txt .

RUN apt-get update -y \
	&& apt-get upgrade -y \
	&& apt-get install -y gcc default-libmysqlclient-dev pkg-config \
	&& rm -rf /var/lib/apt/list/*

RUN pip install mysqlclient O
RUN pip install --no-cache-dir -r requirements.txt

COPY . . 

EXPOSE 8000

CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
